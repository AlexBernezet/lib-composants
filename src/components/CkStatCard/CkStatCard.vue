<script setup lang="ts">
/** Chiffre clé de l'admin : « COMMANDES 12 — dont 1 annulée ». */
export interface CkStatCardProps {
  label: string
  value: string | number
  hint?: string
}

defineProps<CkStatCardProps>()
</script>

<template>
  <div class="ck-stat">
    <p class="ck-stat__label">{{ label }}</p>
    <p class="ck-stat__value">{{ value }}</p>
    <p v-if="hint" class="ck-stat__hint">{{ hint }}</p>
  </div>
</template>

<style>
.ck-stat {
  display: grid;
  gap: var(--ck-space-1);
  padding: var(--ck-space-4);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-stat p { margin: 0; }
.ck-stat__label {
  color: var(--ck-color-text-muted);
  font-size: 0.6875rem;
  font-weight: var(--ck-font-weight-medium);
  letter-spacing: var(--ck-letter-spacing-caps);
  text-transform: uppercase;
}
.ck-stat__value {
  font-family: var(--ck-font-display);
  font-size: clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
  line-height: 1.15;
  font-variant-numeric: lining-nums;
}
.ck-stat__hint { display: none; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); }
@media (min-width: 768px) {
  .ck-stat { padding: var(--ck-space-5); }
  .ck-stat__hint { display: block; }
}
</style>
