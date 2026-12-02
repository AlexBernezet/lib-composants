<script setup lang="ts">
import { computed } from 'vue'
import type { OrderLine, Price } from '../../types'
import { formatPrice } from '../../utils/format'

/** Lignes « 4 × Le Classique … 14,00 € » suivies du total (récap et ticket). */
export interface CkOrderLinesProps {
  lines: OrderLine[]
  /** Libellé du total ; sans total, seules les lignes sont rendues. */
  totalLabel?: string
  totalHint?: string
  /** Total explicite ; par défaut la somme des lignes. */
  total?: Price
}

const props = defineProps<CkOrderLinesProps>()

const sum = computed<Price>(() => props.total ?? { amountCents: props.lines.reduce((n, l) => n + l.unitPrice.amountCents * l.quantity, 0) })
</script>

<template>
  <div class="ck-order-lines">
    <ul class="ck-order-lines__list">
      <li v-for="line in lines" :key="line.name" class="ck-order-lines__line">
        <span class="ck-order-lines__qty">{{ line.quantity }} ×</span>
        <span class="ck-order-lines__name">{{ line.name }}</span>
        <span class="ck-order-lines__price">{{ formatPrice({ amountCents: line.unitPrice.amountCents * line.quantity, currency: line.unitPrice.currency }) }}</span>
      </li>
    </ul>
    <slot />
    <div v-if="totalLabel" class="ck-order-lines__total">
      <p class="ck-order-lines__total-label">
        <strong>{{ totalLabel }}</strong>
        <span v-if="totalHint">{{ totalHint }}</span>
      </p>
      <p class="ck-order-lines__total-amount">{{ formatPrice(sum) }}</p>
    </div>
  </div>
</template>

<style>
.ck-order-lines { display: grid; gap: var(--ck-space-4); color: var(--ck-color-text); font-family: var(--ck-font-sans); }
.ck-order-lines__list { display: grid; gap: var(--ck-space-3); margin: 0; padding: 0 0 var(--ck-space-4); border-bottom: 1px solid var(--ck-color-border); list-style: none; }
.ck-order-lines__line { display: flex; align-items: baseline; gap: var(--ck-space-2); font-size: var(--ck-font-size-sm); }
.ck-order-lines__qty { flex: none; min-width: 1.6rem; color: var(--ck-color-link); font-size: var(--ck-font-size-xs); font-weight: var(--ck-font-weight-semibold); }
.ck-order-lines__name { flex: 1; min-width: 0; }
.ck-order-lines__price { flex: none; font-variant-numeric: tabular-nums; }
.ck-order-lines__total { display: flex; align-items: center; justify-content: space-between; gap: var(--ck-space-3); }
.ck-order-lines__total p { margin: 0; }
.ck-order-lines__total-label { display: grid; font-size: var(--ck-font-size-sm); }
.ck-order-lines__total-label strong { font-weight: var(--ck-font-weight-semibold); }
.ck-order-lines__total-label span { color: var(--ck-color-text-muted); }
.ck-order-lines__total-amount {
  font-family: var(--ck-font-display);
  font-size: clamp(1.75rem, 1.5rem + 1vw, 2.25rem);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
  white-space: nowrap;
}
@media (min-width: 768px) {
  .ck-order-lines__line { font-size: var(--ck-font-size-md); }
}
</style>
