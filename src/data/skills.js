import {
  siReact,
  siJavascript,
  siHtml5,
  siCss,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siPython,
  siOpenjdk,
  siDjango,
  siMongodb,
  siMysql,
  siPostgresql,
  siFirebase,
  siTensorflow,
  siPytorch,
  siOpencv,
  siFlutter,
  siGit,
  siGithub,
  siPostman,
} from 'simple-icons';

// `icon` is a simple-icons object ({ path, hex }) or the name of a generic lucide icon (see SkillCard).
// No proficiency percentages: the previous numeric levels were never shown and are not claimed.

export const skillCategories = ['Frontend', 'Backend', 'Databases', 'AI & ML', 'Tools & Mobile'];

export const skills = [
  // Frontend
  { name: 'React.js', category: 'Frontend', icon: siReact },
  { name: 'JavaScript (ES6+)', category: 'Frontend', icon: siJavascript },
  { name: 'HTML', category: 'Frontend', icon: siHtml5 },
  { name: 'CSS', category: 'Frontend', icon: siCss },
  { name: 'Tailwind CSS', category: 'Frontend', icon: siTailwindcss },

  // Backend
  { name: 'Node.js', category: 'Backend', icon: siNodedotjs },
  { name: 'Express.js', category: 'Backend', icon: siExpress },
  { name: 'Python', category: 'Backend', icon: siPython },
  { name: 'Java', category: 'Backend', icon: siOpenjdk },
  { name: 'Django', category: 'Backend', icon: siDjango },
  { name: 'REST API', category: 'Backend', icon: 'Webhook' },

  // Databases
  { name: 'MongoDB', category: 'Databases', icon: siMongodb },
  { name: 'SQL', category: 'Databases', icon: siMysql },
  { name: 'PostgreSQL', category: 'Databases', icon: siPostgresql },
  { name: 'Firebase', category: 'Databases', icon: siFirebase },

  // AI & ML
  { name: 'TensorFlow', category: 'AI & ML', icon: siTensorflow },
  { name: 'PyTorch', category: 'AI & ML', icon: siPytorch },
  { name: 'OpenCV', category: 'AI & ML', icon: siOpencv },
  { name: 'Deep Learning', category: 'AI & ML', icon: 'BrainCircuit' },

  // Tools & Mobile
  { name: 'Flutter', category: 'Tools & Mobile', icon: siFlutter },
  { name: 'Git', category: 'Tools & Mobile', icon: siGit },
  { name: 'GitHub', category: 'Tools & Mobile', icon: siGithub },
  { name: 'Postman', category: 'Tools & Mobile', icon: siPostman },
];

export const getSkillsByCategory = (category) => skills.filter((s) => s.category === category);
