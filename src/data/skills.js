export const skills = [
  // Frontend
  { name: 'React.js', level: 90, category: 'Frontend' },
  { name: 'JavaScript (ES6+)', level: 95, category: 'Frontend' },
  { name: 'HTML', level: 95, category: 'Frontend' },
  { name: 'CSS', level: 95, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 90, category: 'Frontend' },
  
  // Backend
  { name: 'Node.js', level: 90, category: 'Backend' },
  { name: 'Express.js', level: 90, category: 'Backend' },
  { name: 'Python', level: 85, category: 'Backend' },
  { name: 'Java', level: 80, category: 'Backend' },
  { name: 'Django', level: 75, category: 'Backend' },
  { name: 'REST API', level: 90, category: 'Backend' },
  
  // Database
  { name: 'MongoDB', level: 90, category: 'Backend' },
  { name: 'SQL', level: 85, category: 'Backend' },
  { name: 'PostgreSQL', level: 80, category: 'Backend' },
  { name: 'Firebase', level: 80, category: 'Backend' },
  
  // AI & Machine Learning
  { name: 'TensorFlow', level: 85, category: 'AI' },
  { name: 'PyTorch', level: 85, category: 'AI' },
  { name: 'OpenCV', level: 80, category: 'AI' },
  { name: 'Deep Learning', level: 85, category: 'AI' },
  
  // Mobile Development
  { name: 'Flutter', level: 80, category: 'Tools' },
  
  // Tools & Others
  { name: 'Git', level: 90, category: 'Tools' },
  { name: 'GitHub', level: 90, category: 'Tools' },
  { name: 'Postman', level: 85, category: 'Tools' },
];

export const getSkillsByCategory = (category) => {
  return skills.filter(s => s.category === category);
};

export const getAllSkillCategories = () => {
  return Array.from(new Set(skills.map(s => s.category)));
};
