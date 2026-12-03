import { useEffect, useRef } from 'react';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  TetrahedronGeometry,
  TorusGeometry,
  WebGLRenderer,
} from 'three';

// Palette (matches the design tokens)
const BLUE = new Color('#367BFF');
const VIOLET = new Color('#9255FF');
const CYAN = new Color('#3DD9FF');

/* ------------------------------------------------------------------ */
/* Shaders                                                             */
/* ------------------------------------------------------------------ */

// Holographic faceted surface: fresnel rim + travelling scan bands + animated blue→violet gradient.
const holoVertex = /* glsl */ `
  varying vec3 vN;
  varying vec3 vW;
  varying vec3 vV;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec4 mv = viewMatrix * wp;
    vW = wp.xyz;
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const holoFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  varying vec3 vN;
  varying vec3 vW;
  varying vec3 vV;
  void main() {
    float fres = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.4);
    float band = smoothstep(0.88, 1.0, sin(vW.y * 11.0 - uTime * 1.2) * 0.5 + 0.5);
    float g = sin(vW.x * 0.8 + vW.y * 0.5 + uTime * 0.5) * 0.5 + 0.5;
    vec3 col = mix(uA, uB, g);
    col = mix(col, uC, band * 0.6);
    float a = fres * 0.5 + band * 0.12 + 0.025;
    gl_FragColor = vec4(col * (0.5 + fres * 0.9), a);
  }
`;

// GPU-animated, size-attenuated, softly twinkling particles. Motion is computed in the vertex
// shader so the CPU never touches per-particle data after setup.
const particleVertex = /* glsl */ `
  attribute float aSeed;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uSize;
  uniform float uPR;
  varying vec3 vC;
  varying float vA;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.3 + aSeed * 6.2831) * 0.25;
    p.x += cos(uTime * 0.22 + aSeed * 12.0) * 0.2;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * uPR * (0.55 + aSeed * 0.9) * (8.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
    vC = aColor;
    vA = 0.3 + 0.7 * (0.5 + 0.5 * sin(uTime * 1.1 + aSeed * 30.0));
  }
`;
const particleFragment = /* glsl */ `
  varying vec3 vC;
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vC, smoothstep(0.5, 0.0, d) * vA);
  }
`;

/* ------------------------------------------------------------------ */
/* Builders                                                            */
/* ------------------------------------------------------------------ */

function makeParticles(count, { spread, depth, size, pr }) {
  const position = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const color = new Float32Array(count * 3);
  const tmp = new Color();
  for (let i = 0; i < count; i++) {
    position[i * 3] = (Math.random() - 0.5) * spread[0];
    position[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
    position[i * 3 + 2] = depth[0] + Math.random() * (depth[1] - depth[0]);
    seed[i] = Math.random();
    const r = Math.random();
    // mostly blue / violet, a few cyan highlights
    tmp.copy(r < 0.45 ? BLUE : r < 0.85 ? VIOLET : CYAN);
    color.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(position, 3));
  geometry.setAttribute('aSeed', new BufferAttribute(seed, 1));
  geometry.setAttribute('aColor', new BufferAttribute(color, 3));
  const material = new ShaderMaterial({
    vertexShader: particleVertex,
    fragmentShader: particleFragment,
    uniforms: { uTime: { value: 0 }, uSize: { value: size }, uPR: { value: pr } },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  return new Points(geometry, material);
}

function wire(geometry, color, opacity) {
  return new LineSegments(
    new EdgesGeometry(geometry),
    new LineBasicMaterial({ color, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false }),
  );
}

function ring(radius, color, opacity) {
  return new Mesh(
    new TorusGeometry(radius, 0.006, 6, 160),
    new MeshBasicMaterial({ color, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false }),
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/**
 * Lazy-loaded WebGL hero object. Renders into a transparent canvas that sits above the CSS
 * backdrop. Calls onReady() after the first rendered frame, onFail() if WebGL is unavailable
 * or the context is lost (the parent then keeps the static fallback).
 */
export default function HeroScene({ onReady, onFail }) {
  const canvasRef = useRef(null);
  const cbRef = useRef({ onReady, onFail });
  cbRef.current = { onReady, onFail };

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas.parentElement;
    const isMobile = window.matchMedia('(max-width: 767px)').matches || window.matchMedia('(pointer: coarse)').matches;

    let renderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      cbRef.current.onFail?.();
      return undefined;
    }

    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, 1, 0.1, 50);
    camera.position.set(0, 0, 7);

    /* ---- hero object ---- */
    const rig = new Group(); // positioned per-viewport
    const object = new Group(); // receives mouse rotation
    rig.add(object);
    scene.add(rig);

    const holoUniforms = {
      uTime: { value: 0 },
      uA: { value: BLUE },
      uB: { value: VIOLET },
      uC: { value: CYAN },
    };
    const holoMat = new ShaderMaterial({
      vertexShader: holoVertex,
      fragmentShader: holoFragment,
      uniforms: holoUniforms,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });

    const shellGeo = new IcosahedronGeometry(1.35, 1);
    const shell = new Mesh(shellGeo, holoMat);
    const shellWire = wire(shellGeo, BLUE, 0.6);
    const coreGeo = new IcosahedronGeometry(0.62, 0);
    const core = new Mesh(coreGeo, holoMat);
    const coreWire = wire(coreGeo, CYAN, 0.9);
    object.add(shell, shellWire, core, coreWire);

    const ringA = ring(2.05, CYAN, 0.5);
    ringA.rotation.set(Math.PI / 2.3, 0.2, 0);
    const ringB = ring(2.45, VIOLET, 0.45);
    ringB.rotation.set(Math.PI / 1.7, -0.5, 0.3);
    object.add(ringA, ringB);

    // small orbiting solids
    const orbiterGeos = [new TetrahedronGeometry(0.14), new OctahedronGeometry(0.12)];
    const orbiters = [];
    const orbiterCount = isMobile ? 4 : 7;
    for (let i = 0; i < orbiterCount; i++) {
      const pivot = new Group();
      pivot.rotation.set((Math.random() - 0.5) * 1.6, Math.random() * Math.PI * 2, 0);
      const mesh = wire(orbiterGeos[i % 2], i % 3 === 0 ? CYAN : i % 3 === 1 ? VIOLET : BLUE, 0.95);
      mesh.position.x = 2.3 + (i % 3) * 0.35;
      pivot.add(mesh);
      object.add(pivot);
      orbiters.push({ pivot, mesh, speed: 0.12 + Math.random() * 0.22, phase: Math.random() * 6 });
    }

    /* ---- particles (far = dense + slow, near = sparse + larger, more parallax) ---- */
    const far = makeParticles(isMobile ? 260 : 700, { spread: [22, 12], depth: [-9, -2], size: 3.2, pr: dpr });
    const near = makeParticles(isMobile ? 0 : 90, { spread: [16, 9], depth: [0.5, 3.5], size: 5.5, pr: dpr });
    const farGroup = new Group();
    const nearGroup = new Group();
    farGroup.add(far);
    nearGroup.add(near);
    scene.add(farGroup);
    if (!isMobile) scene.add(nearGroup);

    /* ---- layout / size ---- */
    let aspect = 1;
    const layout = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    };
    layout();
    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(host);

    /* ---- input ---- */
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onPointer = (e) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    /* ---- loop control ---- */
    let visible = true;
    let running = false;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    let firstFrame = true;
    let slowFrames = 0;
    let frames = 0;
    let degraded = 0;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      const t = elapsed;

      // smooth pointer follow (frame-rate independent)
      const k = 1 - Math.exp(-dt * 4);
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;

      // layout-dependent placement: right of the copy on wide screens, above it on narrow ones
      const wide = aspect > 1.25;
      const scrollP = Math.min(window.scrollY / window.innerHeight, 1);
      // narrow screens: a quieter, smaller object tucked top-right behind the copy
      rig.scale.setScalar(wide ? 1 : 0.5);
      rig.position.set(wide ? Math.min(aspect * 1.45, 3.4) : 0.55, (wide ? 0 : 1.65) + scrollP * 1.4, 0);

      object.rotation.y = t * 0.12 + cur.x * 0.55;
      object.rotation.x = Math.sin(t * 0.25) * 0.08 + cur.y * 0.3;
      shellWire.rotation.y = t * 0.05;
      core.rotation.set(t * 0.4, t * 0.55, 0);
      coreWire.rotation.copy(core.rotation);
      ringA.rotation.z = t * 0.18;
      ringB.rotation.z = -t * 0.12;
      object.position.y = Math.sin(t * 0.7) * 0.09; // gentle float

      for (const o of orbiters) {
        o.pivot.rotation.y += dt * o.speed;
        o.mesh.rotation.x += dt * 0.6;
        o.mesh.rotation.y += dt * 0.4;
        o.mesh.position.y = Math.sin(t * 0.8 + o.phase) * 0.12;
      }

      // depth parallax: far barely moves, near moves most
      farGroup.position.set(-cur.x * 0.35, cur.y * 0.22 + scrollP * 0.6, 0);
      nearGroup.position.set(-cur.x * 0.9, cur.y * 0.55 + scrollP * 1.4, 0);
      camera.position.x = cur.x * 0.25;
      camera.position.y = -cur.y * 0.15;
      camera.lookAt(0, 0, 0);

      holoUniforms.uTime.value = t;
      far.material.uniforms.uTime.value = t;
      near.material.uniforms.uTime.value = t;

      renderer.render(scene, camera);

      if (firstFrame) {
        firstFrame = false;
        cbRef.current.onReady?.();
      }

      // adaptive quality: if the device can't hold ~40fps, step down once, then twice
      frames += 1;
      if (frames > 30 && degraded < 2) {
        slowFrames += dt > 0.026 ? 1 : 0;
        if (frames % 90 === 0) {
          if (slowFrames > 30) {
            degraded += 1;
            if (degraded === 1 && dpr > 1) {
              dpr = 1;
              renderer.setPixelRatio(1);
              far.material.uniforms.uPR.value = 1;
              near.material.uniforms.uPR.value = 1;
              layout();
            } else {
              scene.remove(nearGroup);
            }
          }
          slowFrames = 0;
        }
      }
    };

    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(host);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);

    const onLost = (e) => {
      e.preventDefault();
      stop();
      cbRef.current.onFail?.();
    };
    canvas.addEventListener('webglcontextlost', onLost);

    start();

    return () => {
      stop();
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      scene.traverse((obj) => {
        obj.geometry?.dispose?.();
        obj.material?.dispose?.();
      });
      near.geometry.dispose(); // not in the scene on mobile, so the traversal above misses it
      near.material.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />;
}
