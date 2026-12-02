<script setup lang="ts">
export interface CkStepHeadingProps {
  step: number
  title: string
  description?: string
  level?: 2 | 3
}

withDefaults(defineProps<CkStepHeadingProps>(), { level: 2 })
</script>

<template>
  <div class="ck-step-heading">
    <component :is="`h${level}`" class="ck-step-heading__title">
      <span class="ck-step-heading__number" aria-hidden="true">{{ step }}</span>
      <span class="ck-visually-hidden">Étape {{ step }} : </span>{{ title }}
    </component>
    <p v-if="description" class="ck-step-heading__description">{{ description }}</p>
  </div>
</template>

<style>
.ck-step-heading { font-family: var(--ck-font-sans); }
.ck-step-heading__title {
  display: flex;
  align-items: center;
  gap: var(--ck-space-3);
  margin: 0;
  color: var(--ck-color-text);
  font-family: var(--ck-font-display);
  font-size: clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
  line-height: var(--ck-line-height-tight);
}
.ck-step-heading__number {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--ck-color-primary);
  color: var(--ck-color-primary-contrast);
  font-family: var(--ck-font-sans);
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: 0;
}
.ck-step-heading__description { margin: var(--ck-space-1) 0 0; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); }
@media (min-width: 768px) {
  .ck-step-heading__description { margin-left: 2.75rem; font-size: var(--ck-font-size-md); }
}
</style>
