<script setup lang="ts">
import { computed } from 'vue'

export interface CkQuantityStepperProps {
  min?: number
  max?: number
  step?: number
  /** Libellé accessible, ex. « Quantité Le Classique ». */
  label?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<CkQuantityStepperProps>(), {
  min: 0,
  max: 99,
  step: 1,
  label: 'Quantité',
})

const model = defineModel<number>({ default: 0 })

const clamp = (n: number) => Math.min(props.max, Math.max(props.min, n))
const canDecrement = computed(() => !props.disabled && model.value > props.min)
const canIncrement = computed(() => !props.disabled && model.value < props.max)

function update(n: number) {
  model.value = clamp(n)
}

function onInput(event: Event) {
  const n = Number.parseInt((event.target as HTMLInputElement).value, 10)
  if (!Number.isNaN(n)) update(n)
}

function onBlur(event: Event) {
  ;(event.target as HTMLInputElement).value = String(model.value)
}
</script>

<template>
  <div class="ck-stepper" :class="{ 'ck-stepper--disabled': disabled }" role="group" :aria-label="label">
    <button
      type="button"
      class="ck-stepper__btn ck-stepper__btn--minus ck-focus-ring"
      :disabled="!canDecrement"
      :aria-label="`Retirer un (${label})`"
      @click="update(model - step)"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
    </button>
    <input
      class="ck-stepper__input"
      type="text"
      inputmode="numeric"
      pattern="[0-9]*"
      :value="model"
      :disabled="disabled"
      :aria-label="label"
      @input="onInput"
      @blur="onBlur"
      @keydown.up.prevent="update(model + step)"
      @keydown.down.prevent="update(model - step)"
    />
    <button
      type="button"
      class="ck-stepper__btn ck-stepper__btn--plus ck-focus-ring"
      :disabled="!canIncrement"
      :aria-label="`Ajouter un (${label})`"
      @click="update(model + step)"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8M8 4v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
    </button>
  </div>
</template>

<style>
.ck-stepper {
  display: inline-flex;
  align-items: center;
  gap: var(--ck-space-1);
  padding: var(--ck-space-1);
  border-radius: var(--ck-radius-full);
  background: var(--ck-color-surface-sunken);
  font-family: var(--ck-font-sans);
}
.ck-stepper__btn {
  display: inline-grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  transition: background-color var(--ck-duration-fast) var(--ck-easing), opacity var(--ck-duration-fast) var(--ck-easing);
}
.ck-stepper__btn svg { width: 1rem; height: 1rem; }
.ck-stepper__btn--minus { background: var(--ck-color-surface); color: var(--ck-color-text); }
.ck-stepper__btn--minus:disabled { background: var(--ck-color-sand-100); color: var(--ck-color-text-subtle); }
.ck-stepper__btn--plus { background: var(--ck-color-primary); color: var(--ck-color-primary-contrast); }
.ck-stepper__btn--plus:hover:not(:disabled) { background: var(--ck-color-primary-hover); }
.ck-stepper__btn--plus:disabled { opacity: 0.4; }
.ck-stepper__btn:disabled { cursor: not-allowed; }
.ck-stepper__input {
  width: 2rem;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ck-color-text);
  font: inherit;
  font-size: var(--ck-font-size-md);
  font-weight: var(--ck-font-weight-medium);
  text-align: center;
}
.ck-stepper--disabled { opacity: 0.6; }
</style>
