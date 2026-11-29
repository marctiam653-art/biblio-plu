<script setup>
import { ref, computed } from 'vue'

defineProps({ label: { type: String, default: 'Services' } })

const hovered = ref(false) // ouvert par le survol (souris)
const pinned = ref(false)  // ouvert par un clic ou au clavier
const open = computed(() => hovered.value || pinned.value)
const root = ref(null)
const button = ref(null)

function close() {
  hovered.value = false
  pinned.value = false
}
// Échap : ferme le menu et rend le focus au bouton
function onEscape() {
  close()
  button.value?.focus()
}
// Tab : ferme le menu quand le focus sort complètement du composant
function onFocusOut(e) {
  if (!root.value?.contains(e.relatedTarget)) pinned.value = false
}
</script>

<template>
  <li
    ref="root"
    class="nav-dropdown"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @keydown.esc="onEscape"
    @focusout="onFocusOut"
  >
    <button
      ref="button"
      class="nav-dropdown__toggle"
      type="button"
      aria-haspopup="true"
      :aria-expanded="open"
      @click="pinned = !pinned"
    >
      {{ label }} <span aria-hidden="true">▾</span>
    </button>

    <Transition name="fade">
      <ul v-if="open" class="nav-dropdown__menu" @click="close">
        <slot />
      </ul>
    </Transition>
  </li>
</template>

<style scoped>
.nav-dropdown { position: relative; }
.nav-dropdown__toggle {
  font: inherit; font-weight: 500; cursor: pointer; color: inherit; white-space: nowrap;
  padding: var(--space-2) var(--space-3); border: 0; background: transparent;
  border-radius: var(--radius-pill); transition: background 0.2s;
}
.nav-dropdown__toggle:hover,
.nav-dropdown__toggle[aria-expanded='true'] { background: rgba(255, 255, 255, 0.15); }

.nav-dropdown__menu {
  position: absolute; top: 100%; right: 0; z-index: 20; min-width: 11rem;
  margin: var(--space-1) 0 0; padding: var(--space-2); list-style: none;
  background: var(--color-surface); color: var(--color-text);
  border-radius: var(--radius); box-shadow: var(--shadow-md);
}
.nav-dropdown__menu :slotted(a) {
  display: block; padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm); color: var(--color-text); text-decoration: none;
}
.nav-dropdown__menu :slotted(a:hover) { background: var(--color-success-bg); }
</style>