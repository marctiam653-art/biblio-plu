<script setup>
import { ref, watch, nextTick, useId } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '' },
})
const emit = defineEmits(['close'])

const dialog = ref(null)
const titleId = useId() // identifiant unique pour aria-labelledby

// À l'ouverture, la fenêtre prend le focus (le clavier reste dans la modale)
watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      await nextTick() // on attend que la modale soit dans le DOM
      dialog.value?.focus()
    }
  },
)
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="modal" @click.self="emit('close')" @keydown.esc="emit('close')">
        <div
          ref="dialog"
          class="modal__dialog"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          tabindex="-1"
        >
          <h2 :id="titleId" class="modal__title">{{ title }}</h2>
          <slot />
          <button class="btn btn--ghost modal__close" type="button" @click="emit('close')">
            Fermer
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed; inset: 0; z-index: 100;
  display: grid; place-items: center; padding: var(--space-4);
  background: var(--color-overlay);
}
.modal__dialog {
  width: 100%; max-width: 28rem; max-height: 90vh; overflow-y: auto;
  padding: var(--space-6);
  background: var(--color-surface); border-radius: var(--radius);
  box-shadow: var(--shadow-md);
}
.modal__dialog:focus { outline: none; }
.modal__title { margin-top: 0; }
.modal__close { margin-top: var(--space-4); }
</style>