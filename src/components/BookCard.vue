<script setup>
    defineProps({
  book: { type: Object, required: true },
  favorite: { type: Boolean, default: false },
  eager: { type: Boolean, default: false }, // vrai pour l'image visible en premier
})
   const emit = defineEmits(['toggle-favorite'])
</script>
<template>
    <article class="book-card">
        <img class="book-card__cover" :src="book.cover" width="200" height="300"
          :alt="'Couverture de ' + book.title"
          :loading="eager ? 'eager' : 'lazy'"
          :fetchpriority="eager ? 'high' : undefined" />
        <div class="book-card__body">
          <h3 class="book-card__title">
            <RouterLink :to="{ name: 'book', params: { id: book.id } }">
                {{ book.title }}
            </RouterLink>
            </h3>
        <p class="book-card__author">{{ book.author }}</p>
        <p class="book-card__status"
        :class="{ 'book-card__status--off': !book.available }">
        {{ book.available ? 'Disponible' : 'Emprunté' }}
        </p>
        <button class="book-card__fav" type="button"
        :aria-pressed="favorite"
        @click="emit('toggle-favorite', book.id)">
        {{ favorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
        </button>
        <slot name="actions" />
        </div>
    </article>
</template>
<style scoped>

.book-card__title a { color: inherit; text-decoration: none; }
.book-card__title a:hover { color: var(--color-primary); text-decoration: underline; }


.book-card {
  display: flex; flex-direction: column; width: 100%;
  background: var(--color-surface); border-radius: var(--radius);
  box-shadow: var(--shadow-sm); overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}
.book-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }

.book-card__cover {
  width: 100%; height: auto; aspect-ratio: 1 / 1;   /* avant : 2 / 3 */
  object-fit: cover; display: block; background: var(--color-bg);
}

.book-card__body {
  display: flex; flex-direction: column; flex: 1;
  gap: var(--space-1); padding: var(--space-4);
}
.book-card__title { font-size: var(--fs-400); line-height: 1.3; margin: 0; }
.book-card__author { margin: 0; font-size: var(--fs-200); color: var(--color-muted); }

.book-card__status {
  align-self: flex-start; margin: var(--space-2) 0 var(--space-3);
  padding: 0.15rem 0.7rem; border-radius: var(--radius-pill);
  font-size: 0.8rem; font-weight: 600;
  background: var(--color-success-bg); color: var(--color-primary);
}
.book-card__status--off { background: var(--color-danger-bg); color: var(--color-danger); }

.book-card__fav {
  margin-top: auto; font: inherit; font-size: var(--fs-200); font-weight: 600;
  padding: 0.5rem 0.8rem; border-radius: var(--radius-sm); cursor: pointer;
  border: 1px solid var(--color-primary); background: transparent;
  color: var(--color-primary); transition: background 0.2s, color 0.2s;
}
.book-card__fav:hover,
.book-card__fav[aria-pressed='true'] {
  background: var(--color-primary); color: var(--color-primary-contrast);
}
</style>