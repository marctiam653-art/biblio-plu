<script setup>
import { reactive, ref } from 'vue'

const form = reactive({ name: '', email: '', message: '' })
const sent = ref(false)

function submit() {
  sent.value = true
  Object.assign(form, { name: '', email: '', message: '' })
}
</script>

<template>
  <section class="contact">
    <h1>Contact</h1>
    <p class="contact__intro">Une question ? Écrivez-nous, nous vous répondrons rapidement.</p>

    <p v-if="sent" class="contact__ok" role="status">Merci, votre message a bien été envoyé.</p>

    <form class="contact__form" @submit.prevent="submit">
      <label for="name">Nom</label>
      <input id="name" v-model="form.name" type="text" required />

      <label for="email">Email</label>
      <input id="email" v-model="form.email" type="email" required />

      <label for="message">Message</label>
      <textarea id="message" v-model="form.message" rows="5" required></textarea>

      <button type="submit" class="btn btn--primary">Envoyer</button>
    </form>
  </section>
</template>

<style scoped>
.contact { max-width: 36rem; margin-inline: auto; }
.contact__intro { color: var(--color-muted); }
.contact__form {
  display: grid; gap: var(--space-2);
  background: var(--color-surface); padding: var(--space-6);
  border-radius: var(--radius); box-shadow: var(--shadow-sm);
}
.contact__form label { font-weight: 600; margin-top: var(--space-2); }
.contact__form input, .contact__form textarea {
  font: inherit; padding: 0.65rem 0.8rem;
  border: 1px solid var(--color-border); border-radius: var(--radius-sm);
}
.contact__form button { margin-top: var(--space-4); justify-self: start; }
.contact__ok {
  background: var(--color-success-bg); color: var(--color-primary);
  padding: var(--space-3) var(--space-4); border-radius: var(--radius-sm); font-weight: 600;
}
</style>