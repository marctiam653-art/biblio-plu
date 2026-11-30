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
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooks } from '@/composables/useBooks'
import BaseButton from '@/components/BaseButton.vue'

import { useReservationsStore } from '@/stores/reservations'
import BaseModal from '@/components/BaseModal.vue'

const props = defineProps({ id: String })
const route = useRoute()
const router = useRouter()
const { books, loading, error, load } = useBooks()

const book = computed(() => books.value.find((b) => b.id === Number(props.id)))

// --- Réservation (modale) ---
const reservations = useReservationsStore()
const open = ref(false) // la modale est-elle ouverte ?
const sent = ref(false) // la réservation vient-elle d'être envoyée ?
const form = reactive({ name: '', email: '', pickupDate: '' })
const touched = reactive({ name: false, email: false, pickupDate: false })

// Date du jour au format AAAA-MM-JJ : sert de minimum au champ date
const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10)

// Validation : même principe que ContactView
const errors = computed(() => ({
  name: form.name.trim().length < 2 ? 'Votre nom est requis.' : '',
  email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Adresse e-mail invalide.',
  pickupDate: !form.pickupDate
    ? 'Choisissez une date de retrait.'
    : form.pickupDate < today
      ? 'La date ne peut pas être passée.'
      : '',
}))
const isValid = computed(() => Object.values(errors.value).every((e) => !e))
const show = (k) => touched[k] && !!errors.value[k]

// Ouvre la modale avec un formulaire vierge
function openModal() {
  Object.assign(form, { name: '', email: '', pickupDate: '' })
  Object.keys(touched).forEach((k) => (touched[k] = false))
  sent.value = false
  open.value = true
}

function submit() {
  Object.keys(touched).forEach((k) => (touched[k] = true))
  if (!isValid.value) return
  reservations.add({
    bookId: book.value.id,
    name: form.name.trim(),
    email: form.email.trim(),
    pickupDate: form.pickupDate,
  })
  sent.value = true // affiche le message de confirmation
}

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
        <div class="book-detail__actions">
          <BaseButton type="button" :disabled="!book.available" @click="openModal">
            Réserver
          </BaseButton>
          <BaseButton to="/catalogue" variant="ghost">← Retour au catalogue</BaseButton>
        </div>
        <p v-if="!book.available" class="book-detail__hint">
          Ce livre est actuellement emprunté : la réservation est indisponible.
        </p>
      </div>
    </article>

    <BaseModal :open="open" title="Réserver ce livre" @close="open = false">
  <p v-if="sent" role="status" class="book-detail__ok">
    Merci {{ form.name.trim() }}, votre réservation de « {{ book?.title }} » est enregistrée.
  </p>

  <form v-else class="book-detail__form" novalidate @submit.prevent="submit">
    <div class="field">
      <label for="res-name">Nom</label>
      <input
        id="res-name"
        v-model="form.name"
        type="text"
        autocomplete="name"
        :aria-invalid="show('name')"
        :aria-describedby="show('name') ? 'res-name-err' : undefined"
        @blur="touched.name = true"
      />
      <p v-if="show('name')" id="res-name-err" class="field__error">{{ errors.name }}</p>
    </div>

    <div class="field">
      <label for="res-email">Email</label>
      <input
        id="res-email"
        v-model="form.email"
        type="email"
        autocomplete="email"
        :aria-invalid="show('email')"
        :aria-describedby="show('email') ? 'res-email-err' : undefined"
        @blur="touched.email = true"
      />
      <p v-if="show('email')" id="res-email-err" class="field__error">{{ errors.email }}</p>
    </div>

    <div class="field">
        <label for="res-date">Date de retrait</label>
        <input
          id="res-date"
          v-model="form.pickupDate"
          type="date"
          :min="today"
          :aria-invalid="show('pickupDate')"
          :aria-describedby="show('pickupDate') ? 'res-date-err' : undefined"
          @blur="touched.pickupDate = true"
        />
        <p v-if="show('pickupDate')" id="res-date-err" class="field__error">
          {{ errors.pickupDate }}
        </p>
      </div>

      <BaseButton type="submit">Confirmer</BaseButton>
    </form>
  </BaseModal>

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
  width: 100%; height: auto; aspect-ratio: 1 / 1;   /* avant : 2 / 3 */
  object-fit: cover;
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

.book-detail__actions { display: flex; flex-wrap: wrap; gap: var(--space-3); }
.book-detail__hint { color: var(--color-muted); font-size: var(--fs-200); margin: var(--space-3) 0 0; }
.book-detail__form { display: grid; gap: var(--space-4); }
.book-detail__form button { justify-self: start; }
.book-detail__ok {
  background: var(--color-success-bg); color: var(--color-primary);
  padding: var(--space-3) var(--space-4); border-radius: var(--radius-sm); font-weight: 600;
}

.book-detail__status--off { background: var(--color-danger-bg); color: var(--color-danger); }

@media (max-width: 40rem) {
  .book-detail { grid-template-columns: 1fr; }
  .book-detail__cover { max-width: 14rem; justify-self: center; }
}
</style>