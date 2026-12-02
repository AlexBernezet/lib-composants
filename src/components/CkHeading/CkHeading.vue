<script setup lang="ts">
import { computed } from 'vue'

export interface CkHeadingProps {
  /** Niveau sémantique (h1…h4), indépendant de la taille visuelle. */
  level?: 1 | 2 | 3 | 4
  /** display = hero, page = titre de page, section, card. Tailles fluides mobile → desktop. */
  size?: 'display' | 'page' | 'section' | 'card'
  align?: 'start' | 'center'
}

const props = withDefaults(defineProps<CkHeadingProps>(), { level: 2, size: 'section', align: 'start' })
const tag = computed(() => `h${props.level}`)
</script>

<template>
  <component :is="tag" class="ck-heading" :class="[`ck-heading--${size}`, `ck-heading--${align}`]"><slot /></component>
</template>

<style>
.ck-heading {
  margin: 0;
  color: var(--ck-color-text);
  font-family: var(--ck-font-display);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
  line-height: var(--ck-line-height-tight);
  text-wrap: balance;
}
.ck-heading--display { font-size: clamp(2.25rem, 1.4rem + 3.6vw, 4rem); line-height: 1.05; }
.ck-heading--page { font-size: clamp(2rem, 1.5rem + 2vw, 3rem); }
.ck-heading--section { font-size: clamp(1.5rem, 1.25rem + 1vw, 2.25rem); }
.ck-heading--card { font-size: var(--ck-font-size-xl); letter-spacing: -0.01em; line-height: var(--ck-line-height-snug); }
.ck-heading--center { text-align: center; }
</style>
