<script setup lang="ts">
import type { OrderLine, OrderStatus } from '../../types'
import CkInfoBox from '../CkInfoBox/CkInfoBox.vue'
import CkLogo from '../CkLogo/CkLogo.vue'
import CkOrderLines from '../CkOrderLines/CkOrderLines.vue'
import CkStatusBadge from '../CkStatusBadge/CkStatusBadge.vue'

/** Ticket de retrait de la page Confirmation. */
export interface CkTicketProps {
  /** Ex. « Samedi 5 décembre ». */
  date: string
  /** Ex. « 11h – 11h30 ». */
  time: string
  eyebrow?: string
  /** Ex. « Commande n° 7F3A-92C1 ». */
  reference?: string
  status?: OrderStatus
  lines: OrderLine[]
  totalLabel?: string
  totalHint?: string
  address?: { title: string; text?: string }
}

withDefaults(defineProps<CkTicketProps>(), {
  eyebrow: 'Retrait',
  totalLabel: 'Total à régler sur place',
  totalHint: 'Carte bancaire ou espèces',
})
</script>

<template>
  <article class="ck-ticket">
    <header class="ck-ticket__head">
      <div>
        <p class="ck-ticket__eyebrow">{{ eyebrow }}</p>
        <p class="ck-ticket__date">{{ date }}</p>
        <p class="ck-ticket__time">{{ time }}</p>
      </div>
      <CkLogo icon-only class="ck-ticket__mark" />
    </header>
    <div class="ck-ticket__perforation" aria-hidden="true" />
    <div class="ck-ticket__body">
      <div v-if="reference || status" class="ck-ticket__meta">
        <span v-if="reference" class="ck-ticket__reference">{{ reference }}</span>
        <CkStatusBadge v-if="status" :status="status" />
      </div>
      <CkOrderLines :lines="lines" :total-label="totalLabel" :total-hint="totalHint" />
      <CkInfoBox v-if="address" icon="pin" :title="address.title" :text="address.text" />
      <slot />
    </div>
  </article>
</template>

<style>
.ck-ticket {
  --_notch: var(--ck-ticket-notch, var(--ck-color-bg)); /* couleur du fond derrière le ticket */
  position: relative;
  overflow: hidden;
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-2xl);
  background: var(--ck-color-surface);
  box-shadow: var(--ck-shadow-lg);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-ticket p { margin: 0; }
.ck-ticket__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ck-space-4);
  padding: var(--ck-space-5) var(--ck-space-5) var(--ck-space-6);
  background: var(--ck-color-primary);
  color: var(--ck-color-text-on-dark);
}
.ck-ticket__eyebrow {
  color: var(--ck-color-accent);
  font-size: var(--ck-font-size-xs);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-caps);
  text-transform: uppercase;
}
.ck-ticket__date {
  margin-top: var(--ck-space-1) !important;
  font-family: var(--ck-font-display);
  font-size: clamp(1.625rem, 1.3rem + 1.3vw, 2.25rem);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
  line-height: var(--ck-line-height-tight);
}
.ck-ticket__time { margin-top: var(--ck-space-2) !important; opacity: 0.85; font-size: var(--ck-font-size-md); }
.ck-ticket__mark { font-size: clamp(1.75rem, 1.4rem + 1.4vw, 2.75rem); }
/* Perforation : pointillés + deux encoches de la couleur du fond de page. */
.ck-ticket__perforation {
  position: relative;
  height: 1.5rem;
  margin-inline: var(--ck-space-5);
  background: linear-gradient(90deg, var(--ck-color-sand-400) 50%, transparent 0) 0 50% / 14px 1.5px repeat-x;
}
.ck-ticket__perforation::before,
.ck-ticket__perforation::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  background: var(--_notch);
  transform: translateY(-50%);
}
.ck-ticket__perforation::before { left: calc(-1 * var(--ck-space-5) - 0.65rem); }
.ck-ticket__perforation::after { right: calc(-1 * var(--ck-space-5) - 0.65rem); }
.ck-ticket__body { display: grid; gap: var(--ck-space-4); padding: var(--ck-space-2) var(--ck-space-5) var(--ck-space-5); }
.ck-ticket__meta { display: flex; align-items: center; justify-content: space-between; gap: var(--ck-space-3); }
.ck-ticket__reference { color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-semibold); }
@media (min-width: 768px) {
  .ck-ticket__head { padding: var(--ck-space-6) var(--ck-space-6) var(--ck-space-6); }
  .ck-ticket__perforation { margin-inline: var(--ck-space-6); }
  .ck-ticket__perforation::before { left: calc(-1 * var(--ck-space-6) - 0.65rem); }
  .ck-ticket__perforation::after { right: calc(-1 * var(--ck-space-6) - 0.65rem); }
  .ck-ticket__body { padding: var(--ck-space-2) var(--ck-space-6) var(--ck-space-6); }
}
</style>
