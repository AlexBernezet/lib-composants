<script setup lang="ts">
import CkIcon from '../CkIcon/CkIcon.vue'
import type { IconName } from '../CkIcon/icons'

/** Étape numérotée de « Comment ça marche » (verticale en desktop, horizontale en mobile). */
export interface CkStepCardProps {
  step: number
  title: string
  text?: string
  icon?: IconName
}

defineProps<CkStepCardProps>()
</script>

<template>
  <article class="ck-step-card">
    <span class="ck-step-card__number" aria-hidden="true">{{ step }}</span>
    <div class="ck-step-card__content">
      <h3 class="ck-step-card__title"><span class="ck-visually-hidden">{{ step }}. </span>{{ title }}</h3>
      <p v-if="text" class="ck-step-card__text">{{ text }}</p>
    </div>
    <CkIcon v-if="icon" :name="icon" class="ck-step-card__icon" size="1.375rem" />
  </article>
</template>

<style>
.ck-step-card {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: var(--ck-space-4);
  padding: var(--ck-space-4) var(--ck-space-5);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-step-card__number {
  flex: none;
  color: var(--ck-color-caramel-500);
  font-family: var(--ck-font-display);
  font-size: 2.5rem;
  font-weight: var(--ck-font-weight-semibold);
  line-height: 1;
  opacity: 0.85;
}
.ck-step-card__title {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-lg);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
}
.ck-step-card__text { margin: var(--ck-space-1) 0 0; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); line-height: var(--ck-line-height-normal); }
.ck-step-card__icon { display: none; position: absolute; top: var(--ck-space-5); right: var(--ck-space-5); color: var(--ck-color-cocoa-800); }
@media (min-width: 768px) {
  .ck-step-card { flex-direction: column; gap: var(--ck-space-3); padding: var(--ck-space-5) var(--ck-space-5) var(--ck-space-6); }
  .ck-step-card__number { font-size: 3.5rem; }
  .ck-step-card__title { font-size: var(--ck-font-size-xl); }
  .ck-step-card__text { margin-top: var(--ck-space-3); }
  .ck-step-card__icon { display: block; }
}
</style>
