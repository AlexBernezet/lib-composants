<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import type { NavLink } from '../../types'
import CkLogo from '../CkLogo/CkLogo.vue'
import CkButton from '../CkButton/CkButton.vue'
import CkIcon from '../CkIcon/CkIcon.vue'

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
  /** href de la page courante : lien marqué aria-current="page". */
  current?: string
}

const props = withDefaults(defineProps<CkHeaderProps>(), {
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

// Menu mobile (sous 768px) : bouton qui déplie la navigation sous l'en-tête.
const menuOpen = ref(false)
const menuId = `ck-header-menu-${useId()}`
const close = () => (menuOpen.value = false)
const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
onMounted(() => addEventListener('keydown', onKey))
onBeforeUnmount(() => removeEventListener('keydown', onKey))
const isCurrent = (href: string) => props.current === href
</script>

<template>
  <header class="ck-header" :class="[`ck-header--${tone}`, { 'ck-header--sticky': sticky }]">
    <div class="ck-header__inner">
      <div class="ck-header__brand">
        <slot name="logo"><CkLogo :href="homeHref" :tone="tone === 'dark' ? 'light' : 'dark'" /></slot>
        <slot name="after-logo" />
      </div>
      <nav v-if="links.length" class="ck-header__nav" aria-label="Navigation principale">
        <a v-for="link in links" :key="link.href" :href="link.href" class="ck-header__link ck-focus-ring" :aria-current="isCurrent(link.href) ? 'page' : undefined">{{ link.label }}</a>
      </nav>
      <div class="ck-header__actions">
        <slot name="actions">
          <CkButton v-if="ctaHref" :href="ctaHref" size="sm">{{ ctaLabel }}</CkButton>
        </slot>
        <button
          v-if="links.length"
          type="button"
          class="ck-header__toggle ck-focus-ring"
          :aria-expanded="menuOpen"
          :aria-controls="menuId"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="menuOpen = !menuOpen"
        >
          <CkIcon :name="menuOpen ? 'close' : 'menu'" size="1.35rem" />
        </button>
      </div>
    </div>
    <nav v-if="links.length" v-show="menuOpen" :id="menuId" class="ck-header__menu" aria-label="Navigation principale (mobile)" @click="close">
      <a v-for="link in links" :key="link.href" :href="link.href" class="ck-header__menu-link ck-focus-ring" :aria-current="isCurrent(link.href) ? 'page' : undefined">{{ link.label }}</a>
    </nav>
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
.ck-header__link:hover,
.ck-header__link[aria-current='page'] { color: var(--ck-color-link); }
.ck-header__link[aria-current='page'] { text-decoration: underline 2px; text-underline-offset: 6px; }
.ck-header__toggle {
  display: inline-grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 0;
  border-radius: var(--ck-radius-md);
  background: none;
  color: inherit;
  cursor: pointer;
}
.ck-header__menu {
  display: grid;
  padding: var(--ck-space-2) var(--ck-space-4) var(--ck-space-4);
  border-top: 1px solid var(--ck-color-border);
  background: inherit;
}
.ck-header__menu-link {
  padding: var(--ck-space-3) 0;
  border-bottom: 1px solid var(--ck-color-border-subtle);
  color: inherit;
  font-size: var(--ck-font-size-md);
  font-weight: var(--ck-font-weight-medium);
  text-decoration: none;
}
.ck-header__menu-link:last-child { border-bottom: 0; }
.ck-header__menu-link[aria-current='page'] { color: var(--ck-color-link); font-weight: var(--ck-font-weight-semibold); }
.ck-header__actions { display: flex; align-items: center; gap: var(--ck-space-2); }
@media (max-width: 767.98px) {
  .ck-header__inner { gap: var(--ck-space-2); }
  .ck-header__brand { min-width: 0; }
  .ck-header__toggle { width: 2.25rem; }
}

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
  .ck-header__toggle,
  .ck-header__menu { display: none !important; }
}
</style>
