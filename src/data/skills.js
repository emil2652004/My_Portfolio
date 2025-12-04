export const skills = [
  // Frontend
  { 
    name: 'React.js', 
    level: 90, 
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    color: '#61DAFB'
  },
  { 
    name: 'JavaScript (ES6+)', 
    level: 95, 
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    color: '#F7DF1E'
  },
  { 
    name: 'HTML', 
    level: 95, 
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    color: '#E34F26'
  },
  { 
    name: 'CSS', 
    level: 95, 
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    color: '#1572B6'
  },
  { 
    name: 'Tailwind CSS', 
    level: 90, 
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    color: '#06B6D4'
  },
  
  // Backend
  { 
    name: 'Node.js', 
    level: 90, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    color: '#339933'
  },
  { 
    name: 'Express.js', 
    level: 90, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    color: '#FFFFFF'
  },
  { 
    name: 'Python', 
    level: 85, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    color: '#3776AB'
  },
  { 
    name: 'Java', 
    level: 80, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    color: '#007396'
  },
  { 
    name: 'Django', 
    level: 75, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
    color: '#092E20'
  },
  { 
    name: 'REST API', 
    level: 90, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
    color: '#009688'
  },
  
  // Database
  { 
    name: 'MongoDB', 
    level: 90, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    color: '#47A248'
  },
  { 
    name: 'SQL', 
    level: 85, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    color: '#4479A1'
  },
  { 
    name: 'PostgreSQL', 
    level: 80, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    color: '#4169E1'
  },
  { 
    name: 'Firebase', 
    level: 80, 
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
    color: '#FFCA28'
  },
  
  // AI & Machine Learning
  { 
    name: 'TensorFlow', 
    level: 85, 
    category: 'AI',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
    color: '#FF6F00'
  },
  { 
    name: 'PyTorch', 
    level: 85, 
    category: 'AI',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
    color: '#EE4C2C'
  },
  { 
    name: 'OpenCV', 
    level: 80, 
    category: 'AI',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg',
    color: '#5C3EE8'
  },
  { 
    name: 'Deep Learning', 
    level: 85, 
    category: 'AI',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
    color: '#FF6F00'
  },
  
  // Mobile Development
  { 
    name: 'Flutter', 
    level: 80, 
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
    color: '#02569B'
  },
  
  // Tools & Others
  { 
    name: 'Git', 
    level: 90, 
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    color: '#F05032'
  },
  { 
    name: 'GitHub', 
    level: 90, 
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    color: '#FFFFFF'
  },
  { 
    name: 'Postman', 
    level: 85, 
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
    color: '#FF6C37'
  },
];

export const getSkillsByCategory = (category) => {
  return skills.filter(s => s.category === category);
};

export const getAllSkillCategories = () => {
  return Array.from(new Set(skills.map(s => s.category)));
};
