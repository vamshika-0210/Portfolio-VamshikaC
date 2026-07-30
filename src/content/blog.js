export const blogPosts = [
  {
    slug: 'understanding-microservices',
    title: 'Understanding Microservices: A Practical Introduction',
    excerpt:
      'An exploration of microservices architecture, when to use it, and the trade-offs every backend engineer should understand.',
    category: 'technical',
    publishedAt: '2026-07-15',
    readingTime: 8,
    featured: true,
    popular: true,
    contentPath: null,
  },
  {
    slug: 'my-journey-into-backend-engineering',
    title: 'My Journey into Backend Engineering',
    excerpt:
      'Reflections on what drew me to backend systems, distributed architecture, and building software that scales.',
    category: 'non-technical',
    publishedAt: '2026-07-10',
    readingTime: 5,
    featured: false,
    popular: true,
    contentPath: null,
  },
  {
    slug: 'docker-kubernetes-getting-started',
    title: 'Getting Started with Docker and Kubernetes',
    excerpt:
      'A beginner-friendly walkthrough of containerization and orchestration for backend developers.',
    category: 'technical',
    publishedAt: '2026-07-05',
    readingTime: 10,
    featured: false,
    popular: false,
    contentPath: null,
  },
  {
    slug: 'healthcare-and-technology',
    title: 'Why Healthcare and Technology Fascinate Me',
    excerpt:
      "Thoughts on the intersection of healthcare and software, and the impact technology can have on people's lives.",
    category: 'non-technical',
    publishedAt: '2026-06-28',
    readingTime: 6,
    featured: false,
    popular: false,
    contentPath: null,
  },
]

export const blogCategories = [
  { id: 'all', label: 'All' },
  { id: 'technical', label: 'Technical' },
  { id: 'non-technical', label: 'Non-Technical' },
]

export const featuredPost = blogPosts.find((p) => p.featured)
export const popularPosts = blogPosts.filter((p) => p.popular)
