import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const loading = ref(false)
  const error = ref<string | null>(null)

  const setLoading = (val: boolean) => { loading.value = val }
  const setError = (msg: string | null) => { error.value = msg }

  return { loading, error, setLoading, setError }
})
