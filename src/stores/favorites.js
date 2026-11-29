import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const KEY = 'biblio:favorites'

// Lecture sécurisée : si le localStorage est vide ou contient du JSON invalide,
// on repart d'une liste vide au lieu de faire planter l'application.
function readIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  // État : la liste des identifiants de livres favoris
  const ids = ref(readIds())

  // Getters : valeurs dérivées
  const count = computed(() => ids.value.length)
  const has = (id) => ids.value.includes(id)

  // Action : ajoute le livre s'il n'y est pas, le retire sinon
  function toggle(id) {
    ids.value = has(id) ? ids.value.filter((i) => i !== id) : [...ids.value, id]
  }

  // Persistance : à chaque changement, on sauvegarde dans le navigateur
  watch(ids, (value) => localStorage.setItem(KEY, JSON.stringify(value)), { deep: true })

  return { ids, count, has, toggle }
})