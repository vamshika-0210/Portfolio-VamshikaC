import { useRoute } from 'vue-router'

export function usePageMeta() {
  const route = useRoute()

  function setMeta({ title, description }) {
    if (title) {
      document.title = title
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
    }
  }

  return { route, setMeta }
}
