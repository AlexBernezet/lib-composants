<script setup lang="ts">
/** Carte « PROCHAIN RETRAIT — Samedi 5 décembre » posée sur la photo du hero. */
export interface CkPickupCardProps {
  eyebrow?: string
  title: string
  text?: string
}

withDefaults(defineProps<CkPickupCardProps>(), { eyebrow: 'Prochain retrait' })
</script>

<template>
  <div class="ck-pickup-card">
    <p class="ck-pickup-card__eyebrow">{{ eyebrow }}</p>
    <p class="ck-pickup-card__title">{{ title }}</p>
    <p v-if="text" class="ck-pickup-card__text">{{ text }}</p>
  </div>
</template>

<style>
.ck-pickup-card {
  display: grid;
  gap: 2px;
  padding: var(--ck-space-3) var(--ck-space-4) var(--ck-space-4);
  border: 1px solid var(--ck-color-border-subtle);
  border-radius: var(--ck-radius-lg);
  background: var(--ck-color-surface);
  box-shadow: var(--ck-shadow-lg);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-pickup-card p { margin: 0; }
.ck-pickup-card__eyebrow { color: var(--ck-color-text-muted); font-size: 0.6875rem; font-weight: var(--ck-font-weight-medium); letter-spacing: var(--ck-letter-spacing-caps); text-transform: uppercase; }
.ck-pickup-card__title { font-family: var(--ck-font-display); font-size: var(--ck-font-size-xl); font-weight: var(--ck-font-weight-semibold); letter-spacing: -0.01em; }
.ck-pickup-card__text { color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); }
</style>
