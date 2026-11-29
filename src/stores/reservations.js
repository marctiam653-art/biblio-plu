import { defineStore } from 'pinia'
import { ref } from 'vue'

const KEY = 'biblio:reservations'

// Même lecture sécurisée que pour les favoris
function readItems() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

export const useReservationsStore = defineStore('reservations', () => {
  const items = ref(readItems())

  // Ajoute une réservation, la date d'enregistrement, puis sauvegarde
  function add(reservation) {
    items.value.push({ ...reservation, date: new Date().toISOString() })
    localStorage.setItem(KEY, JSON.stringify(items.value))
  }

  return { items, add }
})