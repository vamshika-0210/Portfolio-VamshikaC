import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: 'Vamshika C — Software Engineer',
      description:
        'Building reliable software. Exploring intelligent systems. Backend Engineering, AI, and Distributed Systems.',
      breadcrumb: null,
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: {
      title: 'About — Vamshika C',
      description:
        'My journey as a software engineer exploring backend systems, AI, and distributed architecture.',
      breadcrumb: [
        { label: 'Home', to: '/' },
        { label: 'About' },
      ],
    },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/ProjectsView.vue'),
    meta: {
      title: 'Projects — Vamshika C',
      description:
        'Selected engineering projects including BillHub, portfolio, and full-stack applications.',
      breadcrumb: [
        { label: 'Home', to: '/' },
        { label: 'Projects' },
      ],
    },
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('@/views/BlogView.vue'),
    meta: {
      title: 'Blog — Vamshika C',
      description:
        'Technical and non-technical writing on software engineering, backend systems, and more.',
      breadcrumb: [
        { label: 'Home', to: '/' },
        { label: 'Blog' },
      ],
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: {
      title: 'Contact — Vamshika C',
      description:
        'Get in touch with Vamshika C. Available for Software Engineering opportunities in Bengaluru, India.',
      breadcrumb: [
        { label: 'Home', to: '/' },
        { label: 'Contact' },
      ],
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: {
      title: 'Page Not Found — Vamshika C',
      description: 'The page you are looking for does not exist.',
      breadcrumb: null,
    },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

router.beforeEach((to) => {
  document.title = to.meta.title || 'Vamshika C — Software Engineer'
  const meta = document.querySelector('meta[name="description"]')
  if (meta && to.meta.description) {
    meta.content = to.meta.description
  }
})

export default router
