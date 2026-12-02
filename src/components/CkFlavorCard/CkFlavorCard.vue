<script setup lang="ts">
import { computed } from 'vue'
import type { Price } from '../../types'
import { formatPrice } from '../../utils/format'
import CkQuantityStepper from '../CkQuantityStepper/CkQuantityStepper.vue'

/** Carte saveur de la page « Commander » : photo, prix et sélecteur de quantité. */
export interface CkFlavorCardProps {
  name: string
  price: Price
  description?: string
  imageSrc?: string
  imageAlt?: string
  /** Ex. « ≈ 110 g ». */
  weight?: string
  /** Quantité maximale sélectionnable pour cette saveur. */
  max?: number
  soldOut?: boolean
  soldOutLabel?: string
  soldOutMessage?: string
  /**
   * card = carte verticale (desktop), row = « ligne saveur » compacte (mobile),
   * responsive = ligne sous 640px, carte au-delà.
   */
  layout?: 'card' | 'row' | 'responsive'
}

const props = withDefaults(defineProps<CkFlavorCardProps>(), {
  max: 48,
  soldOutLabel: 'Épuisé ce weekend',
  soldOutMessage: 'De retour le weekend prochain',
  layout: 'responsive',
})

const quantity = defineModel<number>('quantity', { default: 0 })

const formattedPrice = computed(() => formatPrice(props.price))
const selected = computed(() => !props.soldOut && quantity.value > 0)
</script>

<template>
  <article
    class="ck-flavor-card"
    :class="[`ck-flavor-card--${layout}`, { 'ck-flavor-card--selected': selected, 'ck-flavor-card--sold-out': soldOut }]"
  >
    <div class="ck-flavor-card__media">
      <img v-if="imageSrc" :src="imageSrc" :alt="imageAlt ?? ''" loading="lazy" />
      <span v-if="soldOut" class="ck-flavor-card__flag">{{ soldOutLabel }}</span>
    </div>
    <div class="ck-flavor-card__body">
      <div class="ck-flavor-card__head">
        <h3 class="ck-flavor-card__name">{{ name }}</h3>
        <span class="ck-flavor-card__price">{{ formattedPrice }}</span>
        <span v-if="soldOut" class="ck-flavor-card__sold-inline">{{ soldOutLabel }}</span>
      </div>
      <p v-if="description" class="ck-flavor-card__description">{{ description }}</p>
      <div class="ck-flavor-card__foot">
        <template v-if="soldOut">
          <span class="ck-flavor-card__note">{{ soldOutMessage }}</span>
        </template>
        <template v-else>
          <span class="ck-flavor-card__note">{{ weight }}</span>
          <CkQuantityStepper v-model="quantity" :max="max" :label="`Quantité ${name}`" />
        </template>
      </div>
    </div>
  </article>
</template>

<style>
.ck-flavor-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1.5px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
  transition: border-color var(--ck-duration-normal) var(--ck-easing), box-shadow var(--ck-duration-normal) var(--ck-easing);
}
.ck-flavor-card--selected { border-color: var(--ck-color-accent); box-shadow: 0 0 0 1px var(--ck-color-accent); }
.ck-flavor-card__media { position: relative; aspect-ratio: 16 / 9.3; background: var(--ck-color-sand-200); }
.ck-flavor-card__media { position: relative; overflow: hidden; }
.ck-flavor-card__media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.ck-flavor-card__flag {
  position: absolute;
  top: var(--ck-space-3);
  left: var(--ck-space-3);
  padding: 0.35rem 0.7rem;
  border-radius: var(--ck-radius-full);
  background: var(--ck-color-surface);
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-medium);
}
.ck-flavor-card__body { display: flex; flex: 1; flex-direction: column; gap: var(--ck-space-2); padding: var(--ck-space-4) var(--ck-space-5) var(--ck-space-5); }
.ck-flavor-card__head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--ck-space-3); }
.ck-flavor-card__name {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
  line-height: var(--ck-line-height-snug);
}
.ck-flavor-card__price { flex: none; color: var(--ck-color-price); font-size: var(--ck-font-size-md); font-weight: var(--ck-font-weight-semibold); }
.ck-flavor-card__description { margin: 0; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); line-height: var(--ck-line-height-normal); }
.ck-flavor-card__foot { display: flex; align-items: center; justify-content: space-between; gap: var(--ck-space-3); margin-top: auto; padding-top: var(--ck-space-2); }
.ck-flavor-card__note { color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); }

.ck-flavor-card--sold-out .ck-flavor-card__media img { opacity: 0.55; filter: saturate(0.6); }
.ck-flavor-card--sold-out .ck-flavor-card__name { color: var(--ck-color-text-subtle); }
.ck-flavor-card--sold-out .ck-flavor-card__price { color: var(--ck-color-caramel-500); }
.ck-flavor-card--sold-out .ck-flavor-card__note { color: var(--ck-color-text); }
.ck-flavor-card__sold-inline { display: none; color: var(--ck-color-caramel-500); font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-medium); }

/* Ligne saveur (mobile) — mêmes règles pour layout="row" et layout="responsive" sous 640px. */
.ck-flavor-card--row { flex-direction: row; align-items: center; gap: var(--ck-space-4); padding: var(--ck-space-3); border-radius: var(--ck-radius-lg); }
.ck-flavor-card--row .ck-flavor-card__media { flex: none; width: 4.75rem; aspect-ratio: 1; border-radius: var(--ck-radius-md); }
.ck-flavor-card--row .ck-flavor-card__flag,
.ck-flavor-card--row .ck-flavor-card__description,
.ck-flavor-card--row .ck-flavor-card__note { display: none; }
.ck-flavor-card--row .ck-flavor-card__body { gap: var(--ck-space-1); padding: 0; }
.ck-flavor-card--row .ck-flavor-card__head { flex-direction: column; align-items: flex-start; gap: 2px; }
.ck-flavor-card--row .ck-flavor-card__name { font-size: var(--ck-font-size-lg); }
.ck-flavor-card--row .ck-flavor-card__price { font-size: var(--ck-font-size-sm); }
.ck-flavor-card--row .ck-flavor-card__foot { justify-content: flex-start; padding-top: var(--ck-space-1); }
.ck-flavor-card--row.ck-flavor-card--sold-out .ck-flavor-card__price,
.ck-flavor-card--row.ck-flavor-card--sold-out .ck-flavor-card__foot { display: none; }
.ck-flavor-card--row .ck-flavor-card__sold-inline { display: inline; }
@media (max-width: 639.98px) {
  .ck-flavor-card--responsive { flex-direction: row; align-items: center; gap: var(--ck-space-4); padding: var(--ck-space-3); border-radius: var(--ck-radius-lg); }
  .ck-flavor-card--responsive .ck-flavor-card__media { flex: none; width: 4.75rem; aspect-ratio: 1; border-radius: var(--ck-radius-md); }
  .ck-flavor-card--responsive .ck-flavor-card__flag,
  .ck-flavor-card--responsive .ck-flavor-card__description,
  .ck-flavor-card--responsive .ck-flavor-card__note { display: none; }
  .ck-flavor-card--responsive .ck-flavor-card__body { gap: var(--ck-space-1); padding: 0; }
  .ck-flavor-card--responsive .ck-flavor-card__head { flex-direction: column; align-items: flex-start; gap: 2px; }
  .ck-flavor-card--responsive .ck-flavor-card__name { font-size: var(--ck-font-size-lg); }
  .ck-flavor-card--responsive .ck-flavor-card__price { font-size: var(--ck-font-size-sm); }
  .ck-flavor-card--responsive .ck-flavor-card__foot { justify-content: flex-start; padding-top: var(--ck-space-1); }
  .ck-flavor-card--responsive.ck-flavor-card--sold-out .ck-flavor-card__price,
  .ck-flavor-card--responsive.ck-flavor-card--sold-out .ck-flavor-card__foot { display: none; }
  .ck-flavor-card--responsive .ck-flavor-card__sold-inline { display: inline; }
}
</style>
