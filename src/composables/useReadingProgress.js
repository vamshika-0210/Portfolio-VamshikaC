import { ref } from 'vue'

export function useReadingProgress() {
  const progress = ref(0)

  function updateProgress(element) {
    if (!element) return
    const scrollTop = window.scrollY
    const docHeight = element.scrollHeight - window.innerHeight
    progress.value = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0
  }

  return { progress, updateProgress }
}
