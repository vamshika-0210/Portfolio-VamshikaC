export const commandPaletteItems = [
  { id: 'home', label: 'Home', type: 'route', to: '/' },
  { id: 'about', label: 'About', type: 'route', to: '/about' },
  { id: 'projects', label: 'Projects', type: 'route', to: '/projects' },
  { id: 'blog', label: 'Blog', type: 'route', to: '/blog' },
  { id: 'contact', label: 'Contact', type: 'route', to: '/contact' },
  {
    id: 'resume',
    label: 'Resume',
    type: 'external',
    url: '/resume.pdf',
    disabled: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    type: 'external',
    url: 'https://github.com/vamshika-0210',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    type: 'external',
    url: 'https://www.linkedin.com/in/vamshika-c-527ba7236/',
  },
]
