<script setup>
import { ref, computed, onMounted } from 'vue'
import SearchBar from '@/components/SearchBar.vue'
import BookList from '@/components/BookList.vue'
import { useBooks } from '@/composables/useBooks'

import { useFavoritesStore } from '@/stores/favorites'
import BookCarousel from '@/components/BookCarousel.vue'

const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()

const query = ref('')

const hasQuery = computed(() => query.value.trim() !== '')

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return books.value.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q),
  )
})

onMounted(load)
</script>

<template>
  <section class="hero">
    <div class="hero__inner">
      <h1>Bienvenue à la bibliothèque</h1>
      <SearchBar v-model="query" />
    </div>
  </section>

  <section class="container" aria-labelledby="coeur">
    <h2 id="coeur">{{ hasQuery ? 'Résultats' : 'Coups de cœur' }}</h2>

    <p v-if="loading" role="status">Chargement…</p>
    <p v-else-if="error" role="alert">{{ error }}</p>

    <template v-else-if="hasQuery">
      <p v-if="results.length === 0" role="status">
        Aucun livre ne correspond à « {{ query }} ».
      </p>
      <BookList
        v-else
        :books="results"
        :favorites="favorites.ids"
        @toggle-favorite="favorites.toggle"
      />
    </template>

    <BookCarousel
      v-else
      :items="books.slice(0, 5)"
      :favorites="favorites.ids"
      @toggle-favorite="favorites.toggle"
    />
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  margin-top: calc(var(--space-6) * -1);  /* supprime l'espace entre la nav et le bandeau */
  margin-inline: calc(50% - 50vw);        /* étire le bandeau sur toute la largeur */
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: var(--color-primary-contrast);
}

/* Tracé décoratif entre le header et le bandeau */
.hero::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 4px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-accent),
    var(--color-accent-light),
    var(--color-accent),
    transparent
  );
}

.hero__inner {
  max-width: 72rem;
  margin-inline: auto;
  padding: var(--space-8) var(--space-4) var(--space-6);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.hero h1 { margin-bottom: var(--space-4); }
</style>