<script setup lang="ts">
import { computed } from 'vue'
import CkButton from '../CkButton/CkButton.vue'

/** Bandeau cacao avec appel à l'action (un seul par page). */
export interface CkCtaBandProps {
  title: string
  text?: string
  ctaLabel?: string
  ctaHref?: string
  /** Niveau du titre (h2 par défaut). */
  headingLevel?: 2 | 3
  /** Coins arrondis (bandeau posé dans un conteneur) ; par défaut, bandeau à angles droits. */
  rounded?: boolean
}

const props = withDefaults(defineProps<CkCtaBandProps>(), { headingLevel: 2 })
defineSlots<{ default?: () => unknown; actions?: () => unknown }>()

const heading = computed(() => `h${props.headingLevel}`)
</script>

<template>
  <section class="ck-cta-band" :class="{ 'ck-cta-band--rounded': rounded }">
    <div class="ck-cta-band__copy">
      <component :is="heading" class="ck-cta-band__title">{{ title }}</component>
      <p v-if="text" class="ck-cta-band__text">{{ text }}</p>
      <slot />
    </div>
    <div v-if="$slots.actions || (ctaLabel && ctaHref)" class="ck-cta-band__actions">
      <slot name="actions">
        <CkButton variant="accent" size="lg" :href="ctaHref" arrow block="mobile">{{ ctaLabel }}</CkButton>
      </slot>
    </div>
  </section>
</template>

<style>
.ck-cta-band {
  display: flex;
  flex-direction: column;
  gap: var(--ck-space-5);
  padding: var(--ck-space-6) var(--ck-space-5);
  background: var(--ck-color-primary);
  color: var(--ck-color-text-on-dark);
  font-family: var(--ck-font-sans);
}
.ck-cta-band--rounded { border-radius: var(--ck-radius-2xl); }
.ck-cta-band__copy { display: grid; gap: var(--ck-space-3); max-width: 40rem; }
.ck-cta-band__title {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: clamp(1.5rem, 1.3rem + 0.8vw, 1.875rem);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
  line-height: var(--ck-line-height-tight);
}
.ck-cta-band__text { margin: 0; color: var(--ck-color-text-on-dark-muted); font-size: var(--ck-font-size-md); line-height: var(--ck-line-height-normal); }
.ck-cta-band__actions { display: flex; flex-wrap: wrap; gap: var(--ck-space-3); }

@media (min-width: 768px) {
  .ck-cta-band { flex-direction: row; align-items: center; justify-content: space-between; gap: var(--ck-space-6); padding: var(--ck-space-7) var(--ck-space-7); }
  .ck-cta-band__text { font-size: var(--ck-font-size-lg); }
  .ck-cta-band__actions { flex: none; }
}
</style>
