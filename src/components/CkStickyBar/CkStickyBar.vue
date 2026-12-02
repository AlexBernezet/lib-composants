<script setup lang="ts">
import { computed } from 'vue'
import type { Price } from '../../types'
import { formatPrice } from '../../utils/format'
import CkButton from '../CkButton/CkButton.vue'

/** Barre collée en bas d'écran sur mobile : « 6 cookies · 22,00 € — Voir ma boîte → ». */
export interface CkStickyBarProps {
  /** Ligne du haut, ex. « 6 cookies ». */
  label: string
  total: Price
  ctaLabel?: string
  /** Lien (ex. ancre vers le récap) ; sinon l'événement action est émis. */
  ctaHref?: string
  /** Affiche aussi la barre au-delà de 768px. */
  alwaysVisible?: boolean
  /** Masque la barre (ex. panier vide). */
  hidden?: boolean
}

const props = withDefaults(defineProps<CkStickyBarProps>(), { ctaLabel: 'Voir ma boîte' })
const emit = defineEmits<{ action: [] }>()
const formattedTotal = computed(() => formatPrice(props.total))
</script>

<template>
  <Transition name="ck-sticky-bar">
    <div v-if="!hidden" class="ck-sticky-bar" :class="{ 'ck-sticky-bar--always': alwaysVisible }" role="region" aria-label="Votre boîte">
      <p class="ck-sticky-bar__info">
        <span class="ck-sticky-bar__label">{{ label }}</span>
        <span class="ck-sticky-bar__total">{{ formattedTotal }}</span>
      </p>
      <CkButton :href="ctaHref" size="sm" arrow @click="!ctaHref && emit('action')">{{ ctaLabel }}</CkButton>
    </div>
  </Transition>
</template>

<style>
.ck-sticky-bar {
  position: fixed;
  inset: auto 0 0;
  z-index: var(--ck-z-header);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ck-space-4);
  padding: var(--ck-space-3) var(--ck-space-4) calc(var(--ck-space-3) + env(safe-area-inset-bottom));
  background: var(--ck-color-surface);
  box-shadow: 0 -8px 24px rgb(46 28 18 / 0.1);
  font-family: var(--ck-font-sans);
  color: var(--ck-color-text);
}
.ck-sticky-bar__info { display: grid; margin: 0; }
.ck-sticky-bar__label { color: var(--ck-color-text-muted); font-size: var(--ck-font-size-xs); }
.ck-sticky-bar__total {
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
}
@media (min-width: 768px) {
  .ck-sticky-bar:not(.ck-sticky-bar--always) { display: none; }
}
.ck-sticky-bar-enter-active,
.ck-sticky-bar-leave-active { transition: transform var(--ck-duration-normal) var(--ck-easing); }
.ck-sticky-bar-enter-from,
.ck-sticky-bar-leave-to { transform: translateY(100%); }
</style>
