<script setup lang="ts">
import { computed } from 'vue'
import type { NavLink } from '../../types'

export interface CkFooterProps {
  name?: string
  tagline?: string
  /** Lignes de l'adresse / horaires de retrait. Alias générique : `infoLines`. */
  pickupLines?: string[]
  /** Lignes de la colonne d'informations (adresse, zone d'intervention…). Prioritaire sur `pickupLines`. */
  infoLines?: string[]
  /** Titre de la colonne d'informations (« Retrait » par défaut). */
  infoTitle?: string
  email?: string
  /** Lignes complémentaires du bloc contact (ex. moyens de paiement). */
  contactLines?: string[]
  /** Liens vers les pages du site (colonne « Le site »). */
  links?: NavLink[]
  /** Liens secondaires en bas de page (mentions légales, fiche Google…). */
  bottomLinks?: NavLink[]
}

const props = withDefaults(defineProps<CkFooterProps>(), {
  name: 'Alexander Pâtisserie',
  tagline: 'Cookies artisanaux du weekend',
  pickupLines: () => [],
  infoTitle: 'Retrait',
  contactLines: () => [],
  links: () => [],
  bottomLinks: () => [],
})

const infoRows = computed(() => props.infoLines ?? props.pickupLines)
</script>

<template>
  <footer class="ck-footer">
    <div class="ck-footer__inner">
      <div class="ck-footer__col">
        <p class="ck-footer__name">{{ name }}</p>
        <p class="ck-footer__text">{{ tagline }}</p>
      </div>
      <!-- Nom, adresse, horaires (NAP) : un seul bloc <address>, identique sur tout le site. -->
      <address v-if="infoRows.length" class="ck-footer__col ck-footer__address">
        <p class="ck-footer__title">{{ infoTitle }}</p>
        <p v-for="line in infoRows" :key="line" class="ck-footer__text">{{ line }}</p>
      </address>
      <div v-if="email || contactLines.length" class="ck-footer__col">
        <p class="ck-footer__title">Contact</p>
        <p v-if="email" class="ck-footer__text">
          <a :href="`mailto:${email}`" class="ck-footer__link ck-focus-ring">{{ email }}</a>
        </p>
        <p v-for="line in contactLines" :key="line" class="ck-footer__text">{{ line }}</p>
      </div>
      <nav v-if="links.length" class="ck-footer__col" aria-label="Pages du site">
        <p class="ck-footer__title">Le site</p>
        <ul class="ck-footer__list">
          <li v-for="link in links" :key="link.href"><a :href="link.href" class="ck-footer__link ck-focus-ring">{{ link.label }}</a></li>
        </ul>
      </nav>
      <slot />
    </div>
    <div v-if="bottomLinks.length" class="ck-footer__bottom">
      <a v-for="link in bottomLinks" :key="link.href" :href="link.href" class="ck-footer__link ck-focus-ring">{{ link.label }}</a>
    </div>
  </footer>
</template>

<style>
.ck-footer__address { font-style: normal; }
.ck-footer__list { display: grid; gap: var(--ck-space-1);
  /* cibles tactiles d'au moins 24px de haut */
  line-height: 1.5; margin: 0; padding: 0; list-style: none; font-size: var(--ck-font-size-sm); }
.ck-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ck-space-2) var(--ck-space-5);
  max-width: var(--ck-container-max);
  margin-inline: auto;
  padding: var(--ck-space-4);
  box-sizing: border-box;
  border-top: 1px solid var(--ck-color-border);
  font-size: var(--ck-font-size-xs);
}
.ck-footer {
  background: var(--ck-color-surface-sunken);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-footer__inner {
  display: grid;
  gap: var(--ck-space-5);
  max-width: var(--ck-container-max);
  margin-inline: auto;
  padding: var(--ck-space-6) var(--ck-space-4);
  box-sizing: border-box;
}
.ck-footer__col { display: flex; flex-direction: column; gap: var(--ck-space-1); }
.ck-footer__name {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
}
.ck-footer__title { margin: 0 0 var(--ck-space-1); font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-semibold); }
.ck-footer__text { margin: 0; font-size: var(--ck-font-size-sm); line-height: 1.7; color: var(--ck-color-text-muted); }
.ck-footer__link { color: var(--ck-color-link); text-decoration: none; }
.ck-footer__list .ck-footer__link,
.ck-footer__bottom .ck-footer__link { display: inline-block; padding-block: 3px; min-height: 24px; box-sizing: border-box; }
.ck-footer__link:hover { text-decoration: underline; }

@media (min-width: 768px) {
  .ck-footer__inner { grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); padding: var(--ck-space-7) var(--ck-space-6); }
  .ck-footer__bottom { padding-inline: var(--ck-space-6); }
}
</style>
