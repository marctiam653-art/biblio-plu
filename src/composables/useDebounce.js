import { ref, watch, onScopeDispose } from 'vue'

// Renvoie une ref qui ne suit `source` qu'après `delay` ms sans nouvelle modification.
export function useDebounce(source, delay = 300) {
  const debounced = ref(source.value)
  let timer

  watch(source, (value) => {
    clearTimeout(timer) // chaque nouvelle frappe annule l'attente précédente
    timer = setTimeout(() => (debounced.value = value), delay)
  })
  // Nettoyage : si on quitte la page, la minuterie en cours est annulée
  onScopeDispose(() => clearTimeout(timer))

  return debounced
}

// Usage : const search = useDebounce(query, 300)