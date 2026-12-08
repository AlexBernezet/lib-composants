<script setup lang="ts">
import mascot from '../../assets/alexander-patisserie-mascotte.webp'

export interface CkLogoProps {
  /** Nom affiché à côté de la mascotte. */
  name?: string
  /** Lien vers l'accueil ; sans href, rendu en <span>. */
  href?: string
  /** light = texte crème, pour les fonds cacao (en-tête admin). */
  tone?: 'dark' | 'light'
  size?: 'md' | 'lg'
  /** Masque le nom (mascotte seule). */
  iconOnly?: boolean
  /** Remplace l'image de la mascotte (ex. version SVG ou haute définition servie par le site). */
  src?: string
  /** Marque intégrée : mascotte (par défaut) ou rond caramel à chevrons </> (code). Ignorée si `src` est fourni. */
  mark?: 'mascot' | 'code'
}

withDefaults(defineProps<CkLogoProps>(), {
  name: 'Alexander Pâtisserie',
  tone: 'dark',
  size: 'md',
  mark: 'mascot',
})
</script>

<template>
  <component
    :is="href ? 'a' : 'span'"
    :href="href"
    class="ck-logo"
    :class="[`ck-logo--${tone}`, `ck-logo--${size}`, { 'ck-focus-ring': href }]"
    :role="iconOnly && !href ? 'img' : undefined"
    :aria-label="iconOnly ? name : undefined"
  >
    <!-- Décorative : le nom est donné par le texte ou par aria-label. -->
    <svg v-if="!src && mark === 'code'" class="ck-logo__mark ck-logo__mark--code" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30" class="ck-logo__code-bg" />
      <g fill="none" class="ck-logo__code-fg" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M23 22 13 32l10 10" />
        <path d="M41 22l10 10-10 10" />
        <path d="M35 19 29 45" />
      </g>
    </svg>
    <img v-else class="ck-logo__mark" :src="src ?? mascot" alt="" width="160" height="160" decoding="async" />
    <span v-if="!iconOnly" class="ck-logo__name">{{ name }}</span>
  </component>
</template>

<style>
.ck-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  color: var(--ck-color-text);
  font-family: var(--ck-font-display);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
  text-decoration: none;
  border-radius: var(--ck-radius-sm);
}
.ck-logo--light { color: var(--ck-color-text-on-dark); }
.ck-logo--md { font-size: 1.25rem; }
.ck-logo--lg { font-size: 1.5rem; }
/* La mascotte a des oreilles et des pieds : un peu plus grande que la hauteur de ligne. */
.ck-logo__mark { flex: none; width: 1.75em; height: 1.75em; object-fit: contain; }
.ck-logo__mark--code { width: 1.5em; height: 1.5em; }
.ck-logo__code-bg { fill: var(--ck-color-accent); }
.ck-logo__code-fg { stroke: var(--ck-color-accent-contrast); }
.ck-logo__name { white-space: nowrap; }
/* Petits téléphones : le nom tient sur une ligne à côté des actions de l'en-tête. */
@media (max-width: 419.98px) {
  .ck-logo--md { font-size: 1.0625rem; }
}
@media (max-width: 389.98px) {
  .ck-logo--md { font-size: 1rem; gap: 0.35em; }
}
</style>
