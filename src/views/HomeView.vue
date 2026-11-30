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

const stats = computed(() => ({
  total: books.value.length,
  available: books.value.filter((b) => b.available).length,
  categories: new Set(books.value.map((b) => b.category)).size,
}))

const categories = computed(() => {
  const counts = {}
  books.value.forEach((b) => (counts[b.category] = (counts[b.category] || 0) + 1))
  return Object.entries(counts).map(([name, count]) => ({ name, count }))
})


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
      <p class="hero__eyebrow">Biblio+ · Votre bibliothèque en ligne</p>
      <h1>Bienvenue à la bibliothèque</h1>
      <p class="hero__lead">
        Romans, jeunesse, documentaires : trouvez votre prochaine lecture,
        gardez vos coups de cœur et réservez en quelques clics.
      </p>
      <SearchBar v-model="query" />
      <RouterLink to="/catalogue" class="hero__cta">Parcourir le catalogue</RouterLink>

      <ul v-if="!loading && !error" class="hero__stats" aria-label="La bibliothèque en chiffres">
        <li><strong>{{ stats.total }}</strong> ouvrages</li>
        <li><strong>{{ stats.available }}</strong> disponibles</li>
        <li><strong>{{ stats.categories }}</strong> catégories</li>
      </ul>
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

  <section v-if="!hasQuery && categories.length" class="categories" aria-labelledby="univers">
    <h2 id="univers">Explorer par univers</h2>
    <ul class="categories__list">
      <li v-for="c in categories" :key="c.name">
        <RouterLink to="/catalogue" class="categories__card">
          <strong>{{ c.name }}</strong>
          <span>{{ c.count }} ouvrage(s)</span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  margin-top: calc(var(--space-6) * -1);
  margin-inline: calc(50% - 50vw);
  margin-bottom: var(--space-6);
  /* dégradé semi-transparent posé par-dessus l'image */
  background:
    linear-gradient(135deg, rgba(11, 63, 46, 0.9), rgba(25, 122, 90, 0.78)),
    url('/images/hero-bibliotheque.jpg') center / cover no-repeat;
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

.hero h1 { margin: 0 0 var(--space-3); }

.hero__eyebrow {
  margin: 0 0 var(--space-2);
  font-size: var(--fs-200); font-weight: 600;
  letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--color-accent-light);
}
.hero__lead {
  max-width: 40rem; margin: 0 0 var(--space-6);
  font-size: var(--fs-300); opacity: 0.92;
}

.hero__cta {
  display: inline-flex; align-items: center; min-height: 44px;
  margin-top: var(--space-4); padding: 0 1.6rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent); color: var(--color-primary);
  font-weight: 700; text-decoration: none;
  transition: background 0.2s, transform 0.2s;
}
.hero__cta:hover { background: var(--color-accent-light); transform: translateY(-2px); }

.hero__stats {
  list-style: none; margin: var(--space-6) 0 0; padding: 0;
  display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-8);
}
.hero__stats li { font-size: var(--fs-200); }
.hero__stats strong {
  display: block; font-size: var(--fs-800); line-height: 1.1;
  color: var(--color-accent-light);
}

.categories { margin-top: var(--space-8); }
.categories__list {
  list-style: none; margin: 0; padding: 0; display: grid; gap: var(--space-4);
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
}
.categories__card {
  display: flex; flex-direction: column; gap: var(--space-1);
  padding: var(--space-6); border-radius: var(--radius);
  background: var(--color-surface); box-shadow: var(--shadow-sm);
  border-left: 4px solid var(--color-accent);
  color: inherit; text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
}
.categories__card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.categories__card strong { font-size: var(--fs-300); color: var(--color-primary); }
.categories__card span { font-size: var(--fs-200); color: var(--color-muted); }
</style>