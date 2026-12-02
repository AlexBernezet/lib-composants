<script setup lang="ts">
import { computed } from 'vue'
import type { OrderLine } from '../../types'
import CkBadge from '../CkBadge/CkBadge.vue'
import CkButton from '../CkButton/CkButton.vue'
import CkInfoBox from '../CkInfoBox/CkInfoBox.vue'
import CkOrderLines from '../CkOrderLines/CkOrderLines.vue'

/** Récapitulatif « Votre boîte » de la page Commander. */
export interface CkOrderSummaryProps {
  lines: OrderLine[]
  title?: string
  /** Créneau choisi, ex. { title: 'Samedi 5 décembre · 11h – 11h30', text: '10 rue Pierre Semard…' }. */
  pickup?: { title: string; text?: string }
  totalLabel?: string
  totalHint?: string
  ctaLabel?: string
  ctaDisabled?: boolean
  loading?: boolean
  note?: string
  emptyText?: string
}

const props = withDefaults(defineProps<CkOrderSummaryProps>(), {
  title: 'Votre boîte',
  totalLabel: 'Total',
  totalHint: 'À régler sur place',
  ctaLabel: 'Confirmer la réservation',
  emptyText: 'Ajoutez des cookies pour composer votre boîte.',
})

const emit = defineEmits<{ confirm: [] }>()

const count = computed(() => props.lines.reduce((n, l) => n + l.quantity, 0))
</script>

<template>
  <section class="ck-summary" :aria-label="title">
    <header class="ck-summary__head">
      <h2 class="ck-summary__title">{{ title }}</h2>
      <CkBadge tone="brand" size="sm">{{ count }} cookie{{ count > 1 ? 's' : '' }}</CkBadge>
    </header>
    <p v-if="!count" class="ck-summary__empty">{{ emptyText }}</p>
    <CkOrderLines v-else :lines="lines" :total-label="totalLabel" :total-hint="totalHint">
      <CkInfoBox v-if="pickup" icon="calendar" :title="pickup.title" :text="pickup.text" />
    </CkOrderLines>
    <slot name="actions">
      <CkButton block size="lg" arrow :disabled="ctaDisabled || !count" :loading="loading" @click="emit('confirm')">{{ ctaLabel }}</CkButton>
    </slot>
    <p v-if="note" class="ck-summary__note">{{ note }}</p>
  </section>
</template>

<style>
.ck-summary {
  display: grid;
  gap: var(--ck-space-5);
  padding: var(--ck-space-5);
  border: 1px solid var(--ck-color-border-subtle);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  box-shadow: var(--ck-shadow-md);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-summary__head { display: flex; align-items: center; justify-content: space-between; gap: var(--ck-space-3); }
.ck-summary__title {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
}
.ck-summary__empty { margin: 0; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); }
.ck-summary__note { margin: 0; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-xs); line-height: var(--ck-line-height-normal); text-align: center; }
@media (min-width: 768px) {
  .ck-summary { padding: var(--ck-space-6); }
}
</style>
