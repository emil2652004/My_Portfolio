export const projects = [
  {
    id: '1',
    slug: 'assignment-dashboard-je',
    image: '/projects/assignment-dashboard-je.webp',
    title: 'Assignment Dashboard JE',
    description: 'A comprehensive assignment management dashboard for tracking and managing student assignments',
    fullDescription: 'A modern web application built with JavaScript for managing assignments, tracking submissions, and monitoring student progress in an educational environment.',
    category: 'Web Development',
    tags: ['JavaScript', 'Dashboard', 'Education'],
    techStack: ['React', 'Vite','JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/emil2652004/AssignmentDashboard_JE',
    liveUrl: 'https://assignment-dashboard-je.vercel.app/',
    featured: true,
    challenges: 'Creating an intuitive interface for managing multiple assignments and tracking student progress.',
    solutions: 'Implemented a clean dashboard layout with real-time updates and easy navigation.',
    results: 'Streamlined assignment management process and improved tracking efficiency.',
  },
  {
    id: '2',
    slug: 'job-portal',
    image: '/projects/job-portal.webp',
    title: 'Job Portal',
    description: 'A full-featured job portal platform connecting employers with job seekers',
    fullDescription: 'A comprehensive job portal application built with JavaScript that facilitates job postings, applications, and connects employers with potential candidates.',
    category: 'Web Development',
    tags: ['JavaScript', 'Portal', 'Job Marketplace'],
    techStack: ['React', 'Vite','JavaScript','HTML', 'CSS', 'Node.js'],
    githubUrl: 'https://github.com/emil2652004/job_portal',
    liveUrl: 'https://job-portal-2-7lgq.onrender.com',
    featured: true,
    challenges: 'Building a scalable platform that handles multiple user roles and job listings efficiently.',
    solutions: 'Implemented role-based access control and optimized database queries for better performance.',
    results: 'Created a seamless experience for both employers and job seekers.',
  },
  {
    id: '5',
    slug: 'nativegoods',
    title: 'NativeGoods Marketplace',
    description: 'A hyperlocal e-commerce marketplace that lets small local sellers list stores and sell handmade products online',
    fullDescription: 'A web-based marketplace built with Django and PostgreSQL where sellers create accounts, set up stores, list products and manage inventory, while customers browse, search, add items to a cart and check out.',
    category: 'Web Development',
    tags: ['Django', 'E-Commerce', 'Marketplace'],
    techStack: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/emil2652004/NativeGoods_E-com',
    featured: false,
    challenges: 'Giving small sellers a simple, low-cost way to sell online without technical knowledge.',
    solutions: 'Built seller store setup, product and inventory management, search and filtering, and a simplified cart and checkout on a Django and PostgreSQL backend.',
    results: 'A working multi-seller marketplace covering the full flow from store setup to order tracking.',
  },
  {
    id: '3',
    slug: 'library-management-system',
    title: 'Library Management System',
    description: 'A comprehensive library management system for tracking books, members, and transactions',
    fullDescription: 'A complete library management solution built with HTML, CSS, and JavaScript for managing book inventory, member registrations, and book lending operations.',
    category: 'Web Development',
    tags: ['HTML', 'JavaScript', 'Management System'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/emil2652004/library-management-system',
    featured: false,
    challenges: 'Managing complex relationships between books, members, and lending transactions.',
    solutions: 'Designed an efficient data structure and implemented CRUD operations for all entities.',
    results: 'Simplified library operations and improved book tracking accuracy.',
  },
  {
    id: '4',
    slug: 'ecommerce',
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce website with shopping cart and product management',
    fullDescription: 'A full-featured e-commerce platform built with CSS and JavaScript, featuring product catalogs, shopping cart functionality, and user-friendly checkout process.',
    category: 'Web Development',
    tags: ['CSS', 'JavaScript', 'E-Commerce'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/emil2652004/Ecommerce',
    featured: false,
    challenges: 'Creating a responsive and intuitive shopping experience across all devices.',
    solutions: 'Implemented modern CSS techniques and JavaScript for dynamic cart management.',
    results: 'Built a seamless shopping experience with smooth animations and transitions.',
  },
  
];

export const getProjectBySlug = (slug) => {
  return projects.find(p => p.slug === slug);
};

export const getOtherProjects = () => {
  return projects.filter(p => !p.featured);
};

export const getFeaturedProjects = () => {
  return projects.filter(p => p.featured);
};

export const getProjectsByCategory = (category) => {
  return projects.filter(p => p.category === category);
};

export const getAllCategories = () => {
  return Array.from(new Set(projects.map(p => p.category)));
};
