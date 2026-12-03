// Single source of truth for personal info shown across the site.
// Only facts already present on the existing portfolio live here.

import { companyProjects } from './companyProjects';

export const profile = {
  name: 'Emil Baiju',
  initials: 'EB',
  role: 'Full-Stack Developer',
  roleSecondary: 'Deep Learning Enthusiast',
  intro:
    'Crafting scalable web applications and AI-powered solutions with modern technologies. Specialized in MERN stack, Python, and deep learning to build innovative systems that drive real-world impact.',
  achievement: 'NASA Space Apps Challenge 2025 · Winner, Senior Category',
  email: 'emilbaiju2652004@gmail.com',
  phone: '+91 7902206274',
  phoneHref: 'tel:+917902206274',
  location: 'Erattupetta, Kottayam, Kerala, India',
  // Set to a path (e.g. '/resume.pdf') once the file is added to /public.
  // While null, the "Resume" buttons are hidden instead of linking to a 404.
  resumeUrl: null,
  socials: {
    github: 'https://github.com/emil2652004',
    linkedin: 'https://www.linkedin.com/in/emil-baiju-265eb',
    instagram: 'https://www.instagram.com/_its_me_emil_/',
  },
};

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  ...(companyProjects.length ? [{ id: 'company-projects', label: 'Company' }] : []),
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
