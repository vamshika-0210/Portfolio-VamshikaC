export const projects = [
  {
    id: 'billhub',
    name: 'BillHub',
    description:
      'A microservices-based bill payment platform built using Spring Boot, PostgreSQL, Docker and Kubernetes.',
    coverImage: null,
    coverGradient: 'from-blue-600/30 via-indigo-600/20 to-purple-600/30',
    techStack: ['Spring Boot', 'PostgreSQL', 'Docker', 'Kubernetes', 'Microservices'],
    problemSolved:
      'Centralized bill payment across multiple service providers with a scalable microservices architecture.',
    engineeringHighlights: [
      'Microservices architecture with service isolation and independent deployment',
      'Containerized deployment pipeline using Docker and Kubernetes',
      'Relational data modeling with PostgreSQL for transaction integrity',
    ],
    tags: ['Backend', 'Microservices', 'Featured'],
    featured: true,
    links: {
      viewProject: null,
      github: null,
      demo: null,
    },
  },
  {
    id: 'portfolio',
    name: 'Personal Portfolio Website',
    description:
      'A modern developer portfolio built using Vue.js with a premium UI inspired by Vercel and Linear.',
    coverImage: null,
    coverGradient: 'from-sky-600/30 via-blue-600/20 to-cyan-600/30',
    techStack: ['Vue.js', 'Vite', 'Tailwind CSS', 'Vue Router'],
    problemSolved:
      'A handcrafted portfolio that communicates engineering quality and personal brand to recruiters and collaborators.',
    engineeringHighlights: [
      'Component-based architecture with a reusable design system',
      'Premium dark UI with subtle animations and scroll reveals',
      'Fully responsive layout optimized for desktop and mobile',
    ],
    tags: ['Frontend', 'Vue.js'],
    featured: false,
    links: {
      viewProject: null,
      github: null,
      demo: null,
    },
  },
  {
    id: 'restaurant-management',
    name: 'Restaurant Management System',
    description: 'Backend application developed using Java and Spring Boot.',
    coverImage: null,
    coverGradient: 'from-emerald-600/30 via-teal-600/20 to-green-600/30',
    techStack: ['Java', 'Spring Boot', 'REST APIs'],
    problemSolved:
      'Backend system for restaurant order management, inventory tracking, and operational workflows.',
    engineeringHighlights: [
      'RESTful API design following industry conventions',
      'Clean separation of business logic with Spring Boot architecture',
      'Structured data models for orders, menu items, and inventory',
    ],
    tags: ['Backend', 'Java'],
    featured: false,
    links: {
      viewProject: null,
      github: null,
      demo: null,
    },
  },
  {
    id: 'dinesync-frontend',
    name: 'DineSync Frontend',
    description: 'Restaurant management frontend built using Vue.js.',
    coverImage: null,
    coverGradient: 'from-violet-600/30 via-purple-600/20 to-fuchsia-600/30',
    techStack: ['Vue.js', 'JavaScript', 'CSS'],
    problemSolved:
      'Intuitive frontend interface for restaurant staff to manage orders and daily operations.',
    engineeringHighlights: [
      'Component-driven UI with reusable Vue.js patterns',
      'Responsive layout designed for operational workflows',
      'Clean state management for order and menu interactions',
    ],
    tags: ['Frontend', 'Vue.js'],
    featured: false,
    links: {
      viewProject: null,
      github: null,
      demo: null,
    },
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
