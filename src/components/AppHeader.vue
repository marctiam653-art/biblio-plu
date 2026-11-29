<script setup>
import { ref } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import NavDropdown from '@/components/NavDropdown.vue'

const favorites = useFavoritesStore()
const menuOpen = ref(false) // menu burger ouvert ou fermé (mobile)

// Ferme le menu quand on clique sur un lien (mais pas sur le bouton « Services »)
function onNavClick(event) {
  if (event.target.closest('a')) menuOpen.value = false
}
</script>

<template>
  <header class="app-header" @keydown.esc="menuOpen = false">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__logo">Biblio+</RouterLink>

      <!-- Bouton burger : visible seulement sur petit écran -->
      <button
        class="app-header__toggle"
        type="button"
        aria-label="Menu"
        aria-controls="main-nav"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <span class="app-header__bar" aria-hidden="true"></span>
        <span class="app-header__bar" aria-hidden="true"></span>
        <span class="app-header__bar" aria-hidden="true"></span>
      </button>

      <nav
        id="main-nav"
        class="app-header__menu"
        :class="{ 'is-open': menuOpen }"
        aria-label="Navigation principale"
        @click="onNavClick"
      >
        <ul class="app-header__nav">
          <li><RouterLink to="/">Accueil</RouterLink></li>
          <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
          <li>
            <RouterLink to="/favoris">
              Favoris
              <span class="app-header__badge" aria-hidden="true">{{ favorites.count }}</span>
              <span class="sr-only">({{ favorites.count }} livre(s) en favori)</span>
            </RouterLink>
          </li>
          <NavDropdown label="Services">
            <li><RouterLink to="/catalogue">Rechercher un livre</RouterLink></li>
            <li><RouterLink to="/favoris">Mes favoris</RouterLink></li>
            <li><RouterLink to="/contact">Nous écrire</RouterLink></li>
          </NavDropdown>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky; top: 0; z-index: 10;
  background: var(--color-primary); color: var(--color-primary-contrast);
  box-shadow: var(--shadow-sm);
}
.app-header__inner {
  max-width: 72rem; margin-inline: auto;
  padding: var(--space-3) var(--space-4);
  display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
}
.app-header a { color: inherit; text-decoration: none; }
.app-header__logo { font-size: var(--fs-300); font-weight: 800; letter-spacing: 0.02em; }

/* Bouton burger (trois barres) */
.app-header__toggle {
  display: inline-flex; flex-direction: column; justify-content: center; gap: 5px;
  width: 44px; height: 44px; padding: 0 10px; cursor: pointer;
  color: inherit; background: transparent;
  border: 2px solid rgba(255, 255, 255, 0.4); border-radius: var(--radius-sm);
}
.app-header__toggle:hover { background: rgba(255, 255, 255, 0.15); }
.app-header__bar { display: block; height: 3px; border-radius: 2px; background: currentColor; }

/* Menu : caché par défaut sur mobile, affiché quand on l'ouvre */
.app-header__menu { display: none; flex-basis: 100%; }
.app-header__menu.is-open { display: block; }

.app-header__nav {
  display: flex; flex-direction: column; gap: var(--space-1);
  list-style: none; margin: var(--space-3) 0 0; padding: 0;
}
.app-header__nav a {
  display: flex; align-items: center; min-height: 44px;
  padding: var(--space-2) var(--space-3); white-space: nowrap;
  border-radius: var(--radius-pill); font-weight: 500;
  transition: background 0.2s;
}
.app-header__badge {
  display: inline-block; min-width: 1.4rem; margin-left: var(--space-1);
  padding: 0 0.4rem; border-radius: var(--radius-pill); text-align: center;
  background: var(--color-accent); color: var(--color-primary);
  font-size: 0.8rem; font-weight: 700; line-height: 1.4rem;
}
.app-header__nav a:hover { background: rgba(255, 255, 255, 0.15); }
.app-header__nav a.router-link-exact-active {
  background: rgba(255, 255, 255, 0.25); font-weight: 700;
}

/* À partir de 768 px : barre horizontale, plus de bouton burger */
@media (min-width: 48em) {
  .app-header__toggle { display: none; }
  .app-header__menu { display: block; flex-basis: auto; }
  .app-header__nav { flex-direction: row; gap: var(--space-2); margin: 0; }
}
</style>