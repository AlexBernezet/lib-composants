<script setup lang="ts">
import { useId } from 'vue'
import type { SlotItem } from '../../types'

export interface CkSlotPickerProps {
  items: SlotItem[]
  /** Nom accessible du groupe, ex. « Créneau de retrait ». */
  label: string
  name?: string
  /** Libellé d'un créneau complet. */
  fullLabel?: string
}

const props = withDefaults(defineProps<CkSlotPickerProps>(), { fullLabel: 'Complet' })
const model = defineModel<string>()

const groupName = props.name ?? `ck-slot-${useId()}`

function placesLabel(n: number) {
  return `${n} place${n > 1 ? 's' : ''}`
}
</script>

<template>
  <div class="ck-slots" role="radiogroup" :aria-label="label">
    <label
      v-for="item in items"
      :key="item.value"
      class="ck-slot"
      :class="{ 'ck-slot--selected': model === item.value, 'ck-slot--full': item.remaining <= 0 }"
    >
      <input
        v-model="model"
        class="ck-slot__input ck-visually-hidden"
        type="radio"
        :name="groupName"
        :value="item.value"
        :disabled="item.remaining <= 0"
      />
      <span class="ck-slot__label">{{ item.label }}</span>
      <span class="ck-slot__meta">{{ item.remaining <= 0 ? fullLabel : placesLabel(item.remaining) }}</span>
    </label>
  </div>
</template>

<style>
.ck-slots {
  display: grid;
  /* Maquettes : 2 colonnes sur mobile, 3 au-delà (6 créneaux = 2 lignes pleines). */
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ck-space-3);
}
@media (min-width: 640px) {
  .ck-slots { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.ck-slot {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--ck-space-3) var(--ck-space-4);
  border: 1.5px solid var(--ck-color-border);
  border-radius: var(--ck-radius-md);
  background: var(--ck-color-surface);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
  cursor: pointer;
  transition: background-color var(--ck-duration-fast) var(--ck-easing), border-color var(--ck-duration-fast) var(--ck-easing);
}
.ck-slot:hover:not(.ck-slot--selected, .ck-slot--full) { border-color: var(--ck-color-sand-500); }
.ck-slot__label { font-size: var(--ck-font-size-md); font-weight: var(--ck-font-weight-medium); }
.ck-slot__meta { font-size: var(--ck-font-size-xs); color: var(--ck-color-link); }
.ck-slot--selected { background: var(--ck-color-accent); border-color: var(--ck-color-primary); }
.ck-slot--selected .ck-slot__meta { color: var(--ck-color-primary); }
.ck-slot--full { background: var(--ck-color-sand-250); border-color: var(--ck-color-sand-300); color: var(--ck-color-text-subtle); cursor: not-allowed; }
.ck-slot--full .ck-slot__label { text-decoration: line-through; }
.ck-slot--full .ck-slot__meta { color: var(--ck-color-text-subtle); }
.ck-slot:has(.ck-slot__input:focus-visible) { outline: 2px solid var(--ck-color-focus); outline-offset: 2px; }
</style>
