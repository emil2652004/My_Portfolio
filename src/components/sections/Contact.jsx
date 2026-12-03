import { useId, useRef, useState } from 'react';
import { Check, Copy, Loader2, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../../data/profile';
import { Section } from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import Card from '../ui/Card';
import SocialIcons from '../ui/SocialIcons';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email.trim())) errors.email = 'That email address doesn’t look right.';
  if (!message.trim()) errors.message = 'Please write a message.';
  else if (message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  else if (message.length > 2000) errors.message = 'Please keep it under 2000 characters.';
  return errors;
}

function Field({ label, error, id, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-display text-sm font-medium text-fg">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (hasError) =>
  `w-full rounded-control border bg-white/[0.03] px-4 py-3 text-fg placeholder:text-dim transition-colors duration-200 focus:border-brand-400 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-brand-400/40 ${
    hasError ? 'border-red-400/70' : 'border-line-strong'
  }`;

function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState({ name: '', email: '', message: '', company: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverError, setServerError] = useState('');
  const firstInvalid = useRef(null);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus('success');
        setValues({ name: '', email: '', message: '', company: '' });
        return;
      }
      const data = await res.json().catch(() => ({}));
      setServerError(data.error || 'Something went wrong.');
      setStatus('error');
    } catch {
      setServerError('Couldn’t reach the server.');
      setStatus('error');
    }
  };

  const id = (k) => `${uid}-${k}`;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" ref={firstInvalid}>
      <Field label="Your name" id={id('name')} error={errors.name}>
        <input
          id={id('name')}
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={set('name')}
          maxLength={100}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${id('name')}-error` : undefined}
          className={inputClass(errors.name)}
        />
      </Field>

      <Field label="Your email" id={id('email')} error={errors.email}>
        <input
          id={id('email')}
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={set('email')}
          maxLength={200}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `${id('email')}-error` : undefined}
          className={inputClass(errors.email)}
        />
      </Field>

      <Field label="Message" id={id('message')} error={errors.message}>
        <textarea
          id={id('message')}
          rows={5}
          value={values.message}
          onChange={set('message')}
          maxLength={2000}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${id('message')}-error` : undefined}
          className={`${inputClass(errors.message)} resize-y`}
        />
        <p className="mt-1.5 text-right text-xs text-dim">{values.message.length}/2000</p>
      </Field>

      {/* honeypot: hidden from people and assistive tech, bots fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={set('company')} />
        </label>
      </div>

      <Button type="submit" size="lg" disabled={status === 'sending'} icon={status === 'sending' ? Loader2 : Send} className="w-full">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </Button>

      <div role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
        {status === 'success' && (
          <p className="flex items-center gap-2 text-emerald-300">
            <Check aria-hidden="true" className="h-4 w-4" /> Message sent. Thank you, I’ll get back to you soon.
          </p>
        )}
        {status === 'error' && (
          <p className="text-red-300">
            {serverError} You can also email me directly at{' '}
            <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
              {profile.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-line text-muted transition-colors hover:border-brand-400/70 hover:text-fg"
    >
      {copied ? <Check aria-hidden="true" className="h-4 w-4 text-emerald-300" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
    </button>
  );
}

export default function Contact() {
  return (
    <Section id="contact" className="overflow-hidden">
      {/* animated background details: radiating rings + slow glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-[18%] h-[28rem] w-[28rem]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-full border border-brand-400/25"
              style={{ animation: `contact-ring 6s ease-out ${i * 2}s infinite` }}
            />
          ))}
        </div>
        <div
          className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(146,85,255,0.2), transparent)' }}
        />
      </div>

      <SectionHeading
        index="07"
        eyebrow="Contact"
        title="Let's work together"
        accent="together"
        description="Have a project in mind or want to collaborate? Feel free to reach out. I am always open to discussing new opportunities."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="min-w-0 space-y-4 lg:col-span-5">
          <Card padding="md" className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-brand-fill text-white shadow-glow-sm">
              <Send aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-[0.6875rem] uppercase tracking-[0.14em] text-dim">Email</p>
              <a href={`mailto:${profile.email}`} className="block truncate py-1 text-fg hover:text-cyan-300">
                {profile.email}
              </a>
            </div>
            <CopyEmail />
          </Card>

          <Card padding="md" className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-line bg-white/[0.04] text-brand-300">
              <Phone aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[0.6875rem] uppercase tracking-[0.14em] text-dim">Phone</p>
              <a href={profile.phoneHref} className="inline-block py-1.5 text-fg hover:text-cyan-300">
                {profile.phone}
              </a>
            </div>
          </Card>

          <Card padding="md" className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-line bg-white/[0.04] text-violet-300">
              <MapPin aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[0.6875rem] uppercase tracking-[0.14em] text-dim">Location</p>
              <p className="text-fg">{profile.location}</p>
            </div>
          </Card>

          <div className="pt-3">
            <p className="mb-3 font-display text-sm font-medium text-muted">Find me online</p>
            <SocialIcons />
          </div>
        </Reveal>

        <Reveal className="min-w-0 lg:col-span-7" delay={0.1}>
          <Card padding="lg" className="gradient-border" data-active="true">
            <h3 className="mb-6 text-h3 text-fg">Send a message</h3>
            <ContactForm />
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
