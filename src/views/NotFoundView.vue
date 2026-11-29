<script setup>
import BaseButton from '@/components/BaseButton.vue'
</script>

<template>
  <div class="container not-found">
    <h1>Page introuvable</h1>
    <p>La page demandée n'existe pas ou a été déplacée.</p>
    <BaseButton to="/">Retour à l'accueil</BaseButton>
  </div>
</template>

<style scoped>
.not-found { text-align: center; padding-block: var(--space-8); }
</style>