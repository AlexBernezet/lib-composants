<script setup lang="ts">
import { computed } from 'vue'
import type { OrderStatus, Price } from '../../types'
import { formatPrice } from '../../utils/format'
import CkIcon from '../CkIcon/CkIcon.vue'
import CkStatusBadge from '../CkStatusBadge/CkStatusBadge.vue'

/** Ligne de commande de l'espace admin, avec changement de statut. */
export interface CkOrderRowProps {
  customerName: string
  phone?: string
  /** Résumé du contenu, ex. « 4 Classique · 2 Éclats ». */
  summary: string
  total: Price
  /** Commentaire du client, affiché sous le résumé. */
  note?: string
  /** Le nom devient un bouton qui émet `open` (détail de la commande). */
  openable?: boolean
}

const props = defineProps<CkOrderRowProps>()
const status = defineModel<OrderStatus>('status', { required: true })
const emit = defineEmits<{ open: [] }>()

const actions: { value: OrderStatus; label: string }[] = [
  { value: 'ready', label: 'Prête' },
  { value: 'collected', label: 'Retirée' },
  { value: 'cancelled', label: 'Annuler' },
]

const formattedTotal = computed(() => formatPrice(props.total))
const telHref = computed(() => (props.phone ? `tel:${props.phone.replace(/[^\d+]/g, '')}` : undefined))
</script>

<template>
  <article class="ck-order-row" :class="{ 'ck-order-row--cancelled': status === 'cancelled' }">
    <p class="ck-order-row__name">
      <button v-if="openable" type="button" class="ck-order-row__open ck-focus-ring" :aria-label="`Détail de la commande de ${customerName}`" @click="emit('open')">
        {{ customerName }}<CkIcon name="chevron-right" size="1rem" />
      </button>
      <template v-else>{{ customerName }}</template>
    </p>
    <p v-if="phone" class="ck-order-row__phone">
      <a :href="telHref" class="ck-focus-ring"><CkIcon name="phone" class="ck-order-row__phone-icon" />{{ phone }}</a>
    </p>
    <p class="ck-order-row__summary">
      {{ summary }}
      <span v-if="note" class="ck-order-row__note"><CkIcon name="info" size="0.9rem" />{{ note }}</span>
    </p>
    <p class="ck-order-row__total">{{ formattedTotal }}</p>
    <div class="ck-order-row__status"><CkStatusBadge :status="status" /></div>
    <div class="ck-order-row__actions" role="group" :aria-label="`Statut de la commande de ${customerName}`">
      <button
        v-for="action in actions"
        :key="action.value"
        type="button"
        class="ck-order-row__action ck-focus-ring"
        :class="[`ck-order-row__action--${action.value}`, { 'ck-order-row__action--active': status === action.value }]"
        :aria-pressed="status === action.value"
        @click="status = action.value"
      >
        {{ action.label }}
      </button>
    </div>
  </article>
</template>

<style>
.ck-order-row__open {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0;
  border: 0;
  border-radius: var(--ck-radius-sm);
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}
.ck-order-row__open:hover { color: var(--ck-color-link); text-decoration: underline; text-underline-offset: 3px; }
.ck-order-row__open .ck-icon { color: var(--ck-color-text-muted); }
.ck-order-row__note {
  display: flex;
  align-items: flex-start;
  gap: 0.3rem;
  margin-top: 2px;
  color: var(--ck-color-caramel-700);
  font-size: var(--ck-font-size-xs);
  font-style: italic;
}
.ck-order-row__note .ck-icon { flex: none; margin-top: 1px; }
/* Mobile d'abord : nom + statut, téléphone cliquable, contenu + total, actions pleine largeur. */
.ck-order-row {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'name status'
    'phone phone'
    'summary total'
    'actions actions';
  align-items: center;
  gap: var(--ck-space-2) var(--ck-space-4);
  padding: var(--ck-space-4);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-lg);
  background: var(--ck-color-surface);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-order-row p { margin: 0; }
.ck-order-row__name { grid-area: name; font-weight: var(--ck-font-weight-semibold); }
.ck-order-row__phone { grid-area: phone; font-size: var(--ck-font-size-sm); }
.ck-order-row__phone a {
  display: inline-flex;
  align-items: center;
  gap: var(--ck-space-2);
  color: var(--ck-color-link);
  text-decoration: underline;
  text-underline-offset: 3px;
  border-radius: 4px;
}
.ck-order-row__summary { grid-area: summary; font-size: var(--ck-font-size-sm); line-height: var(--ck-line-height-snug); }
.ck-order-row__total { grid-area: total; justify-self: end; font-weight: var(--ck-font-weight-semibold); font-variant-numeric: tabular-nums; white-space: nowrap; }
.ck-order-row__status { grid-area: status; justify-self: end; }
.ck-order-row__actions {
  grid-area: actions;
  display: flex;
  margin-top: var(--ck-space-1);
  padding: 3px;
  border-radius: var(--ck-radius-full);
  background: var(--ck-color-surface-sunken);
}
.ck-order-row__action {
  flex: 1;
  padding: 0.55rem 0.85rem;
  border: 1px solid transparent;
  border-radius: var(--ck-radius-full);
  background: transparent;
  color: var(--ck-color-text);
  font: inherit;
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-medium);
  white-space: nowrap;
  cursor: pointer;
}
.ck-order-row__action:hover { background: rgb(255 253 249 / 0.6); }
.ck-order-row__action--cancelled { color: var(--ck-color-danger); }
.ck-order-row__action--active { background: var(--ck-color-surface); border-color: var(--ck-color-border); box-shadow: var(--ck-shadow-sm); }
.ck-order-row--cancelled > :not(.ck-order-row__actions) { opacity: 0.55; }

/* Desktop : une seule ligne. */
@media (min-width: 900px) {
  .ck-order-row {
    grid-template-columns: minmax(10rem, 1.3fr) minmax(8rem, 1fr) 5.5rem 6.5rem auto;
    grid-template-areas:
      'name summary total status actions'
      'phone summary total status actions';
    row-gap: 2px;
    padding: var(--ck-space-4) var(--ck-space-5);
  }
  .ck-order-row__phone a { color: var(--ck-color-text-muted); text-decoration: none; }
  .ck-order-row__phone-icon { display: none; }
  .ck-order-row__status { justify-self: start; }
  .ck-order-row__actions { justify-self: end; margin-top: 0; }
  .ck-order-row__action { flex: none; padding: 0.45rem 0.85rem; }
}
</style>
