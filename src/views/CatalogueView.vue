<script setup>
import { ref, computed, onMounted } from 'vue'
import SearchBar from '@/components/SearchBar.vue'
import BookList from '@/components/BookList.vue'

const books = ref([])
const query = ref('')


const category = ref('')
const sort = ref('title')
const page = ref(1)
const PER_PAGE = 8

/*
const filtered = computed(() => {
  const q = query.value.toLowerCase()
  return books.value.filter(
    (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q),
  )
})
*/
const filtered = computed(() =>
 books.value
 .filter(b => !category.value || b.category === category.value)
 .filter(b => (b.title + ' ' + b.author).toLowerCase()
 .includes(query.value.trim().toLowerCase()))
 .sort((a, b) => a[sort.value] > b[sort.value] ? 1 : -1)
)
const pageCount = computed(() => Math.ceil(filtered.value.length / PER_PAGE))
const visible = computed(() =>
 filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
)




onMounted(async () => {
  const res = await fetch(import.meta.env.BASE_URL + 'data/books.json')
  books.value = await res.json()
})
</script>

<template>
  <section class="page-head">
    <h1>Catalogue</h1>
    <p class="page-head__count">{{ filtered.length }} ouvrage(s)</p>
    <SearchBar v-model="query" />
  </section>
  <BookList :books="filtered" />
</template>

<style scoped>
.page-head { margin-bottom: var(--space-6); }
.page-head h1 { margin: 0; }
.page-head__count { color: var(--color-muted); margin: var(--space-1) 0 var(--space-4); }
</style>

