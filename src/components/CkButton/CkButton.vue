<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonVariant, Size } from '../../types'
import CkIcon from '../CkIcon/CkIcon.vue'
import type { IconName } from '../CkIcon/icons'

export interface CkButtonProps {
  /** primary = cacao, accent = caramel, outline = contour cacao, ghost = sans fond. */
  variant?: ButtonVariant
  size?: Size
  type?: 'button' | 'submit' | 'reset'
  /** Rend un lien <a> au lieu d'un <button>. */
  href?: string
  disabled?: boolean
  loading?: boolean
  /** Pleine largeur ; 'mobile' = pleine largeur sous 768px seulement. */
  block?: boolean | 'mobile'
  /** Pictogramme avant le libellé. */
  icon?: IconName
  /** Sous 768px, n'affiche que le pictogramme (bouton rond) ; le libellé reste lu. */
  collapse?: boolean
  /** Ajoute la flèche → de la maquette après le libellé. */
  arrow?: boolean
}

const props = withDefaults(defineProps<CkButtonProps>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
})

defineSlots<{
  default?: () => unknown
  'icon-left'?: () => unknown
  'icon-right'?: () => unknown
}>()

const isDisabled = computed(() => props.disabled || props.loading)
const tag = computed(() => (props.href ? 'a' : 'button'))
const attrs = computed(() =>
  props.href
    ? {
        href: isDisabled.value ? undefined : props.href,
        'aria-disabled': isDisabled.value || undefined,
        role: isDisabled.value ? 'link' : undefined,
      }
    : { type: props.type, disabled: isDisabled.value },
)
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="ck-button ck-focus-ring"
    :class="[
      `ck-button--${variant}`,
      `ck-button--${size}`,
      {
        'ck-button--block': block === true,
        'ck-button--block-mobile': block === 'mobile',
        'ck-button--collapse': collapse,
        'ck-button--loading': loading,
      },
    ]"
    :aria-busy="loading || undefined"
  >
    <span v-if="loading" class="ck-button__spinner" aria-hidden="true" />
    <span v-if="$slots['icon-left']" class="ck-button__icon"><slot name="icon-left" /></span>
    <CkIcon v-else-if="icon" :name="icon" class="ck-button__icon" size="1.15em" />
    <span class="ck-button__label"><slot /></span>
    <span v-if="$slots['icon-right']" class="ck-button__icon"><slot name="icon-right" /></span>
    <svg v-else-if="arrow" class="ck-button__icon ck-button__arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </component>
</template>

<style>
.ck-button {
  --_bg: var(--ck-color-primary);
  --_bg-hover: var(--ck-color-primary-hover);
  --_fg: var(--ck-color-primary-contrast);
  --_border: transparent;

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ck-space-2);
  box-sizing: border-box;
  border: 1.5px solid var(--_border);
  border-radius: var(--ck-radius-full);
  background: var(--_bg);
  color: var(--_fg);
  font-family: var(--ck-font-sans);
  font-weight: var(--ck-font-weight-medium);
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color var(--ck-duration-fast) var(--ck-easing),
    transform var(--ck-duration-fast) var(--ck-easing);
}
.ck-button:hover:not(:disabled, [aria-disabled='true']) { background: var(--_bg-hover); }
.ck-button:hover:not(:disabled, [aria-disabled='true']) .ck-button__arrow { transform: translateX(2px); }
.ck-button:active:not(:disabled, [aria-disabled='true']) { transform: translateY(1px); }
.ck-button:disabled,
.ck-button[aria-disabled='true'] { opacity: 0.5; cursor: not-allowed; }

.ck-button--sm { height: 2.5rem; padding: 0 var(--ck-space-4); font-size: var(--ck-font-size-sm); }
.ck-button--md { height: 3rem; padding: 0 var(--ck-space-5); font-size: var(--ck-font-size-md); }
.ck-button--lg { height: 3.375rem; padding: 0 var(--ck-space-6); font-size: var(--ck-font-size-md); }
.ck-button--block { display: flex; width: 100%; }
@media (max-width: 767.98px) {
  .ck-button--block-mobile { display: flex; width: 100%; }
  .ck-button--collapse { width: 2.5rem; padding: 0; }
  .ck-button--collapse.ck-button--md { width: 3rem; }
  .ck-button--collapse .ck-button__label {
    position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
  }
}

.ck-button--accent {
  --_bg: var(--ck-color-accent);
  --_bg-hover: var(--ck-color-accent-hover);
  --_fg: var(--ck-color-accent-contrast);
}
.ck-button--outline {
  --_bg: var(--ck-color-surface);
  --_bg-hover: var(--ck-color-sand-100);
  --_fg: var(--ck-color-primary);
  --_border: var(--ck-color-primary);
}
.ck-button--ghost {
  --_bg: transparent;
  --_bg-hover: var(--ck-color-sand-200);
  --_fg: var(--ck-color-text);
}

.ck-button__icon { display: inline-flex; flex: none; }
.ck-button__arrow {
  width: 1em;
  height: 1em;
  transition: transform var(--ck-duration-fast) var(--ck-easing);
}
.ck-button--loading .ck-button__label,
.ck-button--loading .ck-button__icon { visibility: hidden; }
.ck-button__spinner {
  position: absolute;
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: ck-spin 0.7s linear infinite;
}
@keyframes ck-spin { to { transform: rotate(360deg); } }
</style>
