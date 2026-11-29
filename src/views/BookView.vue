<!--
<script setup>
defineProps({ id: String })
</script>

<template>
  <div class="container">
    <h1>Livre n° {{ id }}</h1>
  </div>
</template>
-->

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooks } from '@/composables/useBooks'
import BaseButton from '@/components/BaseButton.vue'

const props = defineProps({ id: String })
const route = useRoute()
const router = useRouter()
const { books, loading, error, load } = useBooks()

const book = computed(() => books.value.find((b) => b.id === Number(props.id)))

onMounted(async () => {
  await load()
  if (!error.value && !book.value) {
    router.replace({
      name: 'not-found',
      params: { pathMatch: route.path.substring(1).split('/') },
      query: route.query,
      hash: route.hash,
    })
  }
})
</script>

<template>
  <div class="container">
    <p v-if="loading" role="status" class="state">Chargement…</p>

    <div v-else-if="error" role="alert" class="state">
      <p>{{ error }}</p>
      <BaseButton type="button" @click="load">Réessayer</BaseButton>
    </div>

    <article v-else-if="book" class="book-detail">
      <img
        class="book-detail__cover"
        :src="book.cover"
        width="200"
        height="300"
        :alt="'Couverture de ' + book.title"
      />
      <div class="book-detail__body">
        <h1>{{ book.title }}</h1>
        <p class="book-detail__meta">{{ book.author }} · {{ book.year }} · {{ book.category }}</p>
        <p>{{ book.summary }}</p>
        <p
          class="book-detail__status"
          :class="{ 'book-detail__status--off': !book.available }"
        >
          {{ book.available ? 'Disponible' : 'Emprunté' }}
        </p>
        <BaseButton to="/catalogue" variant="ghost">← Retour au catalogue</BaseButton>
      </div>
    </article>
  </div>
</template>

<style scoped>
.state { text-align: center; color: var(--color-muted); padding: var(--space-8) 0; }

.book-detail {
  display: grid; grid-template-columns: 14rem 1fr; gap: var(--space-6);
  background: var(--color-surface); padding: var(--space-6);
  border-radius: var(--radius); box-shadow: var(--shadow-sm);
}
.book-detail__cover {
  width: 100%; height: auto; aspect-ratio: 2 / 3; object-fit: cover;
  border-radius: var(--radius-sm); box-shadow: var(--shadow-md);
}
.book-detail__body h1 { margin-bottom: var(--space-2); }
.book-detail__meta { color: var(--color-muted); margin: 0 0 var(--space-4); }
.book-detail__status {
  display: inline-block; margin: var(--space-2) 0 var(--space-6);
  padding: 0.15rem 0.8rem; border-radius: var(--radius-pill);
  font-size: var(--fs-200); font-weight: 600;
  background: var(--color-success-bg); color: var(--color-primary);
}
.book-detail__status--off { background: var(--color-danger-bg); color: var(--color-danger); }

@media (max-width: 40rem) {
  .book-detail { grid-template-columns: 1fr; }
  .book-detail__cover { max-width: 14rem; justify-self: center; }
}
</style>