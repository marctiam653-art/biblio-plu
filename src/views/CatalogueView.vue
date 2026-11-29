<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useBooks } from '@/composables/useBooks'
import SearchBar from '@/components/SearchBar.vue'
import BookList from '@/components/BookList.vue'
import BaseButton from '@/components/BaseButton.vue'

import { useFavoritesStore } from '@/stores/favorites'
import { useDebounce } from '@/composables/useDebounce'

const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()

onMounted(load)

const rawQuery = ref('') // ce que l'utilisateur tape (immédiat)
const query = useDebounce(rawQuery, 300) // valeur utilisée par le filtre (retardée)
const category = ref('')
const sort = ref('title')
const page = ref(1)
const PER_PAGE = 8

const categories = computed(() => [...new Set(books.value.map((b) => b.category))])

const filtered = computed(() =>
  books.value
    .filter((b) => !category.value || b.category === category.value)
    .filter((b) =>
      (b.title + ' ' + b.author).toLowerCase().includes(query.value.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort.value === 'year' ? a.year - b.year : a.title.localeCompare(b.title, 'fr'),
    ),
)

const pageCount = computed(() => Math.ceil(filtered.value.length / PER_PAGE))
const visible = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE),
)

watch([query, category, sort], () => (page.value = 1)) // retour page 1
</script>

<template>
  <div class="container">
    <section class="page-head">
      <h1>Catalogue</h1>
      <p v-if="!loading && !error" class="page-head__count">
        {{ filtered.length }} ouvrage(s)
      </p>
      <div class="toolbar">
        <SearchBar v-model="rawQuery" />
        <select v-model="category" aria-label="Catégorie">
          <option value="">Toutes les catégories</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
        <select v-model="sort" aria-label="Trier par">
          <option value="title">Titre</option>
          <option value="year">Année</option>
        </select>
      </div>
    </section>

    <p v-if="loading" role="status" class="state">Chargement…</p>
    <div v-else-if="error" role="alert" class="state">
      <p>{{ error }}</p>
      <BaseButton type="button" @click="load">Réessayer</BaseButton>
    </div>
    <p v-else-if="!filtered.length" class="state">Aucun résultat.</p>
    <template v-else>
      <BookList
        :books="visible"
        :favorites="favorites.ids"
        @toggle-favorite="favorites.toggle"
      />
      <nav v-if="pageCount > 1" class="pagination" aria-label="Pagination">
        <BaseButton type="button" variant="ghost" :disabled="page === 1" @click="page--">
          Précédent
        </BaseButton>
        <span>Page {{ page }} / {{ pageCount }}</span>
        <BaseButton
          type="button"
          variant="ghost"
          :disabled="page === pageCount"
          @click="page++"
        >
          Suivant
        </BaseButton>
      </nav>
    </template>
  </div>
</template>

<style scoped>
.page-head { margin-bottom: var(--space-6); }
.page-head h1 { margin: 0; }
.page-head__count { color: var(--color-muted); margin: var(--space-1) 0 var(--space-4); }

.toolbar { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
.toolbar .search { flex: 1 1 14rem; }
.toolbar select {
  font: inherit; padding: 0.8rem 1.2rem; cursor: pointer;
  border-radius: var(--radius-pill); border: 1px solid var(--color-border);
  background: var(--color-surface); box-shadow: var(--shadow-sm);
}

.state { text-align: center; color: var(--color-muted); padding: var(--space-8) 0; }

.pagination {
  display: flex; justify-content: center; align-items: center;
  gap: var(--space-4); margin-top: var(--space-8);
}
.pagination span { color: var(--color-muted); font-size: var(--fs-200); }
</style>