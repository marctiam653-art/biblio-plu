<script setup>
import { ref, computed } from 'vue'
import BookCard from '@/components/BookCard.vue'

const props = defineProps({
  items: { type: Array, required: true },
  // ids des livres favoris, pour que l'étoile de la carte fonctionne aussi ici
  favorites: { type: Array, default: () => [] },
})
defineEmits(['toggle-favorite'])

const index = ref(0)
const current = computed(() => props.items[index.value])

// Le modulo fait revenir au début après le dernier livre (et inversement)
const next = () => (index.value = (index.value + 1) % props.items.length)
const prev = () => (index.value = (index.value - 1 + props.items.length) % props.items.length)
</script>

<template>
  <section
    v-if="items.length"
    class="carousel"
    aria-roledescription="carrousel"
    aria-label="Coups de cœur"
    @keydown.left="prev"
    @keydown.right="next"
  >
    <button class="carousel__btn" type="button" aria-label="Livre précédent" @click="prev">‹</button>

    <div class="carousel__stage">
      <Transition name="slide" mode="out-in">
        <BookCard
          v-if="current"
          :key="current.id"
          :book="current"
          :favorite="favorites.includes(current.id)"
          eager
          @toggle-favorite="$emit('toggle-favorite', $event)"
        />
      </Transition>
    </div>

    <button class="carousel__btn" type="button" aria-label="Livre suivant" @click="next">›</button>

    <!-- Annonce pour les lecteurs d'écran à chaque changement de livre -->
    <p class="sr-only" aria-live="polite">Livre {{ index + 1 }} sur {{ items.length }}</p>
  </section>
</template>

<style scoped>
.carousel {
  display: flex; align-items: center; justify-content: center; gap: var(--space-4);
}
.carousel__stage { width: min(100%, 14rem); }
.carousel__btn {
  flex: none; width: 2.75rem; height: 2.75rem; border-radius: 50%; cursor: pointer;
  font: inherit; font-size: var(--fs-600); line-height: 1;
  border: 2px solid var(--color-primary); background: var(--color-surface);
  color: var(--color-primary); transition: background 0.2s, color 0.2s;
}
.carousel__btn:hover { background: var(--color-primary); color: var(--color-primary-contrast); }

/* Animation de glissement (étape 2 du cours) */
.slide-enter-active, .slide-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.slide-enter-from { opacity: 0; transform: translateX(30px); }
.slide-leave-to { opacity: 0; transform: translateX(-30px); }
</style>