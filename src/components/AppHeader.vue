<script setup>
import { useFavoritesStore } from '@/stores/favorites'
import NavDropdown from '@/components/NavDropdown.vue'

const favorites = useFavoritesStore()
</script>


<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__logo">Biblio+</RouterLink>
      <nav aria-label="Navigation principale">
        <ul class="app-header__nav">
          <li><RouterLink to="/">Accueil</RouterLink></li>
          <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
          <NavDropdown label="Services">
            <li><RouterLink to="/catalogue">Rechercher un livre</RouterLink></li>
            <li><RouterLink to="/favoris">Mes favoris</RouterLink></li>
            <li><RouterLink to="/contact">Nous écrire</RouterLink></li>
          </NavDropdown>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
           <li>
            <RouterLink to="/favoris">
              Favoris
              <span class="app-header__badge" aria-hidden="true">{{ favorites.count }}</span>
              <span class="sr-only">({{ favorites.count }} livre(s) en favori)</span>
            </RouterLink>
          </li>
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
  display: flex; justify-content: space-between; align-items: center;
}
.app-header a { color: inherit; text-decoration: none; }
.app-header__logo { font-size: var(--fs-300); font-weight: 800; letter-spacing: 0.02em; }
.app-header__nav {
  display: flex; gap: var(--space-2);
  list-style: none; margin: 0; padding: 0;
}
.app-header__nav a {
  display: block; padding: var(--space-2) var(--space-3);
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

.app-header__nav a:hover { background: rgba(255, 255, 255, 0.15); }
.app-header__nav a.router-link-exact-active {
  background: rgba(255, 255, 255, 0.25); font-weight: 700;
}
</style>