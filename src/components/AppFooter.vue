<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <div class="app-footer__inner">
      <section class="app-footer__brand">
        <p class="app-footer__logo">Biblio+</p>
        <p>
          Votre bibliothèque en ligne : parcourez le catalogue, gardez vos livres
          préférés et réservez en quelques clics.
        </p>
      </section>

      <nav aria-label="Navigation du pied de page">
        <h2 class="app-footer__title">Navigation</h2>
        <ul>
          <li><RouterLink to="/">Accueil</RouterLink></li>
          <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
          <li><RouterLink to="/favoris">Favoris</RouterLink></li>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </nav>

      <nav aria-label="Services">
        <h2 class="app-footer__title">Services</h2>
        <ul>
          <li><RouterLink to="/catalogue">Rechercher un livre</RouterLink></li>
          <li><RouterLink to="/favoris">Mes favoris</RouterLink></li>
          <li><RouterLink to="/contact">Nous écrire</RouterLink></li>
        </ul>
      </nav>

      <section>
        <h2 class="app-footer__title">Contact</h2>
        <ul>
          <li>
            <a href="mailto:node12656@gmail.com">node12656@gmail.com</a>
          </li>
          <li>Ouvert du mardi au samedi</li>
        </ul>
      </section>
    </div>

    <div class="app-footer__bottom">
      <p>© {{ year }} Biblio+. Tous droits réservés.</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: var(--color-primary);
  color: rgba(255, 255, 255, 0.85);
  border-top: 4px solid var(--color-accent);
  font-size: var(--fs-200);
}
.app-footer__inner {
  max-width: 72rem; margin-inline: auto;
  padding: var(--space-8) var(--space-4) var(--space-6);
  display: grid; gap: var(--space-6);
}
.app-footer p { margin: 0; line-height: 1.6; }
.app-footer__logo {
  font-size: var(--fs-600); font-weight: 800;
  color: var(--color-primary-contrast); margin-bottom: var(--space-2) !important;
}
.app-footer__title {
  margin: 0 0 var(--space-3); font-size: var(--fs-400);
  text-transform: uppercase; letter-spacing: 0.06em;
  color: var(--color-accent-light);
}
.app-footer ul { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--space-2); }
.app-footer a { color: inherit; text-decoration: none; }
.app-footer a:hover,
.app-footer a:focus-visible { color: var(--color-accent-light); text-decoration: underline; }
.app-footer :focus-visible { outline-color: var(--color-accent-light); }

.app-footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding: var(--space-4); text-align: center;
}

@media (min-width: 48rem) {
  .app-footer__inner { grid-template-columns: 2fr 1fr 1fr 1.5fr; }
}
</style>