<script setup>
import { reactive, computed, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'

const form = reactive({ name: '', email: '', message: '' })
const touched = reactive({ name: false, email: false, message: false })
const sent = ref(false)

const errors = computed(() => ({
  name: form.name.trim().length < 2 ? 'Votre nom est requis.' : '',
  email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Adresse e-mail invalide.',
  message: form.message.trim().length < 10 ? '10 caractères minimum.' : '',
}))
const isValid = computed(() => Object.values(errors.value).every((e) => !e))

// true si le champ a été visité et qu'il est invalide
const show = (k) => touched[k] && !!errors.value[k]

function submit() {
  Object.keys(touched).forEach((k) => (touched[k] = true))
  if (!isValid.value) return
  sent.value = true // simulation : aucun back-end dans ce projet
}
</script>

<template>
  <div class="container">
    <section class="contact">
      <h1>Contact</h1>
      <p class="contact__intro">Une question ? Écrivez-nous, nous vous répondrons rapidement.</p>

      <p v-if="sent" class="contact__ok" role="status">
        Merci, votre message a bien été envoyé.
      </p>

      <form v-else class="contact__form" novalidate @submit.prevent="submit">
        <div class="field">
          <label for="name">Nom</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            :aria-invalid="show('name')"
            :aria-describedby="show('name') ? 'name-err' : undefined"
            @blur="touched.name = true"
          />
          <p v-if="show('name')" id="name-err" class="field__error">{{ errors.name }}</p>
        </div>

        <div class="field">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            :aria-invalid="show('email')"
            :aria-describedby="show('email') ? 'email-err' : undefined"
            @blur="touched.email = true"
          />
          <p v-if="show('email')" id="email-err" class="field__error">{{ errors.email }}</p>
        </div>

        <div class="field">
          <label for="message">Message</label>
          <textarea
            id="message"
            v-model="form.message"
            rows="5"
            :aria-invalid="show('message')"
            :aria-describedby="show('message') ? 'message-err' : undefined"
            @blur="touched.message = true"
          ></textarea>
          <p v-if="show('message')" id="message-err" class="field__error">
            {{ errors.message }}
          </p>
        </div>

        <BaseButton type="submit">Envoyer</BaseButton>
      </form>
    </section>
  </div>
</template>

<style scoped>

.contact__ok {
  background: var(--color-success-bg); color: var(--color-primary);
  padding: var(--space-3) var(--space-4); border-radius: var(--radius-sm); font-weight: 600;
}
</style>