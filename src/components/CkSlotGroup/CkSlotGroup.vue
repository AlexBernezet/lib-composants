<script setup lang="ts">
import CkBadge from '../CkBadge/CkBadge.vue'

/** Groupe de commandes d'un créneau (admin) : « 10h – 10h30 · 24 / 24 cookies ». */
export interface CkSlotGroupProps {
  title: string
  /** Remplissage du créneau, ex. « 24 / 24 cookies ». */
  meta?: string
}

defineProps<CkSlotGroupProps>()
</script>

<template>
  <section class="ck-slot-group">
    <header class="ck-slot-group__head">
      <h3 class="ck-slot-group__title">{{ title }}</h3>
      <CkBadge v-if="meta" tone="brand" size="sm" class="ck-slot-group__meta">{{ meta }}</CkBadge>
    </header>
    <div class="ck-slot-group__items"><slot /></div>
  </section>
</template>

<style>
.ck-slot-group { display: grid; gap: var(--ck-space-3); }
.ck-slot-group__head { display: flex; align-items: center; gap: var(--ck-space-3); }
.ck-slot-group__title {
  margin: 0;
  color: var(--ck-color-text);
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-2xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
}
.ck-slot-group__meta { color: var(--ck-color-text-muted); }
.ck-slot-group__items { display: grid; gap: var(--ck-space-3); }
</style>
