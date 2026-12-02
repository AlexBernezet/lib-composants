<script setup lang="ts">
import type { NavLink } from '../../types'
import CkLogo from '../CkLogo/CkLogo.vue'
import CkButton from '../CkButton/CkButton.vue'

export interface CkHeaderProps {
  links?: NavLink[]
  /** Lien de l'accueil pour le logo. */
  homeHref?: string
  ctaLabel?: string
  ctaHref?: string
  /** dark = bandeau cacao (espace admin). */
  tone?: 'light' | 'dark'
  /** Reste collé en haut au défilement. */
  sticky?: boolean
}

withDefaults(defineProps<CkHeaderProps>(), {
  links: () => [],
  homeHref: '/',
  ctaLabel: 'Réserver',
  tone: 'light',
})

defineSlots<{
  /** Remplace le logo. */
  logo?: () => unknown
  /** Contenu ajouté après le logo (ex. badge « Admin »). */
  'after-logo'?: () => unknown
  /** Remplace le bouton d'action. */
  actions?: () => unknown
}>()
</script>

<template>
  <header class="ck-header" :class="[`ck-header--${tone}`, { 'ck-header--sticky': sticky }]">
    <div class="ck-header__inner">
      <div class="ck-header__brand">
        <slot name="logo"><CkLogo :href="homeHref" :tone="tone === 'dark' ? 'light' : 'dark'" /></slot>
        <slot name="after-logo" />
      </div>
      <nav v-if="links.length" class="ck-header__nav" aria-label="Navigation principale">
        <a v-for="link in links" :key="link.href" :href="link.href" class="ck-header__link ck-focus-ring">{{ link.label }}</a>
      </nav>
      <div class="ck-header__actions">
        <slot name="actions">
          <CkButton v-if="ctaHref" :href="ctaHref" size="sm">{{ ctaLabel }}</CkButton>
        </slot>
      </div>
    </div>
  </header>
</template>

<style>
.ck-header {
  background: var(--ck-color-bg);
  border-bottom: 1px solid var(--ck-color-border);
  font-family: var(--ck-font-sans);
}
.ck-header--sticky { position: sticky; top: 0; z-index: var(--ck-z-header); }
.ck-header--dark { background: var(--ck-color-cocoa-800); border-bottom-color: transparent; color: var(--ck-color-text-on-dark); }
.ck-header__inner {
  display: flex;
  align-items: center;
  gap: var(--ck-space-5);
  max-width: var(--ck-container-max);
  min-height: var(--ck-header-height);
  margin-inline: auto;
  padding-inline: var(--ck-space-4);
  box-sizing: border-box;
}
.ck-header__brand { display: flex; align-items: center; gap: var(--ck-space-3); margin-right: auto; }
.ck-header__nav { display: none; align-items: center; gap: var(--ck-space-6); }
.ck-header__link {
  color: inherit;
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-medium);
  text-decoration: none;
  border-radius: var(--ck-radius-sm);
}
.ck-header__link:hover { color: var(--ck-color-link); }
.ck-header__actions { display: flex; align-items: center; gap: var(--ck-space-3); }

/* Bouton contour lisible sur fond cacao. */
.ck-header--dark .ck-button--outline {
  --_bg: transparent;
  --_bg-hover: rgb(255 255 255 / 0.08);
  --_fg: var(--ck-color-text-on-dark);
  --_border: rgb(251 245 236 / 0.35);
}

@media (min-width: 768px) {
  .ck-header__inner { padding-inline: var(--ck-space-6); }
  .ck-header__nav { display: flex; }
}
</style>
