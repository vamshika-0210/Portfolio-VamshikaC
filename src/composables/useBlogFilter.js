import { ref } from 'vue'

export function useBlogFilter(posts) {
  const activeCategory = ref('all')
  const searchQuery = ref('')

  function setCategory(category) {
    activeCategory.value = category
  }

  function filteredPosts() {
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory.value === 'all' || post.category === activeCategory.value
      const matchesSearch =
        !searchQuery.value ||
        post.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.value.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }

  return {
    activeCategory,
    searchQuery,
    setCategory,
    filteredPosts,
  }
}
