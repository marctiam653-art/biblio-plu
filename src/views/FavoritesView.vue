<script setup>
import { computed, onMounted } from 'vue'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'
import BookList from '@/components/BookList.vue'
import BaseButton from '@/components/BaseButton.vue'

const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()
onMounted(load)

// Les livres dont l'id est dans le store
const list = computed(() => books.value.filter((b) => favorites.has(b.id)))
</script>

<template>
  <div class="container">
    <h1>Mes favoris</h1>

    <p v-if="loading" role="status" class="state">Chargement…</p>
    <div v-else-if="error" role="alert" class="state">
      <p>{{ error }}</p>
      <BaseButton type="button" @click="load">Réessayer</BaseButton>
    </div>
    <div v-else-if="!list.length" class="state">
      <p>Vous n'avez pas encore de favori.</p>
      <BaseButton to="/catalogue">Parcourir le catalogue</BaseButton>
    </div>
    <BookList
      v-else
      :books="list"
      :favorites="favorites.ids"
      @toggle-favorite="favorites.toggle"
    />
  </div>
</template>

<style scoped>
.state { text-align: center; color: var(--color-muted); padding: var(--space-8) 0; }
</style>