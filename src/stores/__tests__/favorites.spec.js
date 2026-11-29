import { setActivePinia, createPinia } from 'pinia'
import { beforeEach, describe, it, expect } from 'vitest'
import { useFavoritesStore } from '../favorites'

describe('favorites', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })
  it('ajoute puis retire un favori', () => {
    const store = useFavoritesStore()
    store.toggle(1)
    expect(store.has(1)).toBe(true)
    store.toggle(1)
    expect(store.has(1)).toBe(false)
  })
})