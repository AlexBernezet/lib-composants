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
}

withDefaults(defineProps<CkLogoProps>(), {
  name: 'Alexander Pâtisserie',
  tone: 'dark',
  size: 'md',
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
    <img class="ck-logo__mark" :src="src ?? mascot" alt="" width="160" height="160" decoding="async" />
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
.ck-logo__name { white-space: nowrap; }
/* Petits téléphones : le nom tient sur une ligne à côté des actions de l'en-tête. */
@media (max-width: 419.98px) {
  .ck-logo--md { font-size: 1.0625rem; }
}
@media (max-width: 389.98px) {
  .ck-logo--md { font-size: 1rem; gap: 0.35em; }
}
</style>
