<script setup lang="ts">
import { computed } from 'vue'
import type { Price } from '../../types'
import { formatPrice } from '../../utils/format'

/** Tuile saveur de l'accueil : vitrine sans sélection de quantité. */
export interface CkFlavorTileProps {
  name: string
  price: Price
  description?: string
  imageSrc?: string
  imageAlt?: string
  href?: string
  soldOut?: boolean
  soldOutLabel?: string
  /** Grande tuile : l'image occupe toute la hauteur disponible. */
  featured?: boolean
}

const props = withDefaults(defineProps<CkFlavorTileProps>(), { soldOutLabel: 'Épuisé' })
const formattedPrice = computed(() => formatPrice(props.price))
</script>

<template>
  <article class="ck-flavor-tile" :class="{ 'ck-flavor-tile--featured': featured, 'ck-flavor-tile--sold-out': soldOut }">
    <div class="ck-flavor-tile__media">
      <img v-if="imageSrc" :src="imageSrc" :alt="imageAlt ?? ''" loading="lazy" />
    </div>
    <div class="ck-flavor-tile__body">
      <div class="ck-flavor-tile__head">
        <h3 class="ck-flavor-tile__name">
          <a v-if="href" :href="href" class="ck-flavor-tile__link">{{ name }}</a>
          <template v-else>{{ name }}</template>
        </h3>
        <span class="ck-flavor-tile__price">{{ soldOut ? soldOutLabel : formattedPrice }}</span>
      </div>
      <p v-if="description" class="ck-flavor-tile__description">{{ description }}</p>
    </div>
  </article>
</template>

<style>
.ck-flavor-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  box-sizing: border-box;
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-flavor-tile__media { aspect-ratio: 16 / 9.5; background: var(--ck-color-sand-200); }
.ck-flavor-tile--featured .ck-flavor-tile__media { flex: 1; aspect-ratio: auto; min-height: 18rem; }
.ck-flavor-tile__media { position: relative; overflow: hidden; }
.ck-flavor-tile__media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.ck-flavor-tile__body { display: flex; flex-direction: column; gap: var(--ck-space-2); padding: var(--ck-space-4) var(--ck-space-5) var(--ck-space-5); }
.ck-flavor-tile__head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--ck-space-3); }
.ck-flavor-tile__name {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
  line-height: var(--ck-line-height-snug);
}
.ck-flavor-tile__link { color: inherit; text-decoration: none; }
.ck-flavor-tile__link::after { content: ''; position: absolute; inset: 0; }
.ck-flavor-tile:has(.ck-flavor-tile__link:focus-visible) { outline: 2px solid var(--ck-color-focus); outline-offset: 2px; }
.ck-flavor-tile__link:focus-visible { outline: none; }
.ck-flavor-tile__price { flex: none; color: var(--ck-color-price); font-size: var(--ck-font-size-md); font-weight: var(--ck-font-weight-semibold); }
.ck-flavor-tile__description { margin: 0; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); line-height: var(--ck-line-height-normal); }
</style>
