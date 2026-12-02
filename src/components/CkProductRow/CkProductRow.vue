<script setup lang="ts">
import { computed } from 'vue'
import type { Price } from '../../types'
import { formatPrice } from '../../utils/format'
import CkIcon from '../CkIcon/CkIcon.vue'
import CkSwitch from '../CkSwitch/CkSwitch.vue'

/** Ligne de saveur de l'admin : photo, nom, prix, mise en vente et bouton « Modifier ». */
export interface CkProductRowProps {
  name: string
  description?: string
  price: Price
  imageSrc?: string
  /** Ligne en cours d'édition (bordure caramel). */
  selected?: boolean
}

const props = defineProps<CkProductRowProps>()
const onSale = defineModel<boolean>('onSale', { default: true })
const emit = defineEmits<{ edit: [] }>()

const formatted = computed(() => formatPrice(props.price))
</script>

<template>
  <div class="ck-product-row" :class="{ 'ck-product-row--selected': selected, 'ck-product-row--hidden': !onSale }">
    <span class="ck-product-row__media">
      <img v-if="imageSrc" :src="imageSrc" alt="" loading="lazy" />
    </span>
    <div class="ck-product-row__text">
      <span class="ck-product-row__name">{{ name }}</span>
      <span v-if="description" class="ck-product-row__desc">{{ description }}</span>
    </div>
    <span class="ck-product-row__price">{{ formatted }}</span>
    <CkSwitch v-model="onSale" class="ck-product-row__sale">
      <span class="ck-product-row__sale-label">{{ onSale ? 'En vente' : 'Masquée' }}</span>
      <span class="ck-visually-hidden">: {{ name }}</span>
    </CkSwitch>
    <button type="button" class="ck-product-row__edit ck-focus-ring" :aria-label="`Modifier ${name}`" :aria-pressed="selected" @click="emit('edit')">
      <CkIcon name="pencil" size="1rem" />
    </button>
  </div>
</template>

<style>
.ck-product-row {
  display: grid;
  grid-template-columns: 3.5rem 1fr auto;
  grid-template-areas: 'media text edit' 'media price sale';
  align-items: center;
  gap: var(--ck-space-2) var(--ck-space-4);
  padding: var(--ck-space-3) var(--ck-space-4);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  font-family: var(--ck-font-sans);
}
.ck-product-row--selected { border: 2px solid var(--ck-color-caramel-500); padding: calc(var(--ck-space-3) - 1px) calc(var(--ck-space-4) - 1px); }
.ck-product-row__media {
  grid-area: media;
  align-self: start;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: var(--ck-radius-md);
  background: var(--ck-color-sand-200);
  overflow: hidden;
}
.ck-product-row__media img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ck-product-row--hidden .ck-product-row__media { opacity: 0.5; }
.ck-product-row__text { grid-area: text; display: grid; gap: 2px; min-width: 0; }
.ck-product-row__name { font-weight: var(--ck-font-weight-semibold); color: var(--ck-color-text); }
.ck-product-row__desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--ck-color-text-muted);
  font-size: var(--ck-font-size-xs);
}
.ck-product-row__price { grid-area: price; font-family: var(--ck-font-display); font-weight: var(--ck-font-weight-semibold); color: var(--ck-color-price); font-variant-numeric: tabular-nums; }
.ck-product-row__sale { grid-area: sale; justify-self: end; font-size: var(--ck-font-size-sm); }
.ck-product-row__sale-label { color: var(--ck-color-text-muted); }
.ck-product-row__edit {
  grid-area: edit;
  justify-self: end;
  display: inline-grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--ck-color-sand-200);
  color: var(--ck-color-text);
  cursor: pointer;
}
.ck-product-row__edit:hover { background: var(--ck-color-sand-300); }
.ck-product-row--selected .ck-product-row__edit { background: var(--ck-color-primary); color: var(--ck-color-text-on-dark); }
@media (min-width: 768px) {
  .ck-product-row { grid-template-columns: 3.75rem 1fr 5rem 8.75rem 2.5rem; grid-template-areas: 'media text price sale edit'; column-gap: var(--ck-space-5); }
  .ck-product-row__media { align-self: center; width: 3.75rem; height: 3.75rem; }
  .ck-product-row__price { text-align: end; }
  .ck-product-row__desc { -webkit-line-clamp: 1; font-size: var(--ck-font-size-sm); }
}
</style>
