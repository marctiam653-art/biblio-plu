<script setup>
    const model = defineModel({ type: String, default: '' })
</script>
<template>
 <form class="search" role="search" @submit.prevent>
    <label for="q" class="sr-only">Rechercher un livre</label>
    <input id="q" v-model="model" type="search"
    placeholder="Titre, auteur…" />
 </form>
</template>
<style scoped>
.search { width: min(100%, 32rem); }
.search input {
  width: 100%; font: inherit; font-size: var(--fs-400);
  padding: 0.8rem 1.2rem; border-radius: var(--radius-pill);
  border: 1px solid var(--color-border); background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}
.search input:focus { outline: 3px solid var(--color-primary); border-color: transparent; }
</style>