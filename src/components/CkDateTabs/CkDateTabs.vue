<script setup lang="ts">
import { useId } from 'vue'
import type { DateTabItem } from '../../types'

export interface CkDateTabsProps {
  items: DateTabItem[]
  /** Nom accessible du groupe, ex. « Jour de retrait ». */
  label: string
  name?: string
}

const props = defineProps<CkDateTabsProps>()
const model = defineModel<string>()

// Boutons radio natifs : les flèches du clavier passent d'un jour à l'autre sans code dédié.
const groupName = props.name ?? `ck-date-${useId()}`
</script>

<template>
  <div class="ck-date-tabs" role="radiogroup" :aria-label="label">
    <label
      v-for="item in items"
      :key="item.value"
      class="ck-date-tab"
      :class="{ 'ck-date-tab--selected': model === item.value, 'ck-date-tab--disabled': item.disabled }"
    >
      <input
        v-model="model"
        class="ck-date-tab__input ck-visually-hidden"
        type="radio"
        :name="groupName"
        :value="item.value"
        :disabled="item.disabled"
      />
      <span class="ck-date-tab__weekday">{{ item.weekday }}</span>
      <span class="ck-date-tab__date">{{ item.date }}</span>
      <span v-if="item.meta" class="ck-date-tab__meta">{{ item.meta }}</span>
    </label>
  </div>
</template>

<style>
.ck-date-tabs {
  display: flex;
  gap: var(--ck-space-3);
  overflow-x: auto;
  padding: 3px; /* laisse la place à l'anneau de focus */
  margin: -3px;
  scrollbar-width: none;
}
.ck-date-tab {
  position: relative;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 6.5rem;
  padding: var(--ck-space-3) var(--ck-space-4);
  box-sizing: border-box;
  border: 1.5px solid var(--ck-color-border);
  border-radius: var(--ck-radius-lg);
  background: var(--ck-color-surface);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
  cursor: pointer;
  transition: background-color var(--ck-duration-fast) var(--ck-easing), border-color var(--ck-duration-fast) var(--ck-easing);
}
.ck-date-tab:hover:not(.ck-date-tab--selected, .ck-date-tab--disabled) { border-color: var(--ck-color-sand-500); }
.ck-date-tab__weekday {
  font-size: var(--ck-font-size-xs);
  font-weight: var(--ck-font-weight-medium);
  letter-spacing: 0.04em;
  color: var(--ck-color-text-muted);
}
.ck-date-tab__date {
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
  line-height: 1.2;
}
.ck-date-tab__meta { font-size: var(--ck-font-size-xs); color: var(--ck-color-text-muted); }
.ck-date-tab--selected { background: var(--ck-color-primary); border-color: var(--ck-color-primary); color: var(--ck-color-text-on-dark); }
.ck-date-tab--selected .ck-date-tab__weekday { color: var(--ck-color-accent); }
.ck-date-tab--selected .ck-date-tab__meta { color: rgb(251 245 236 / 0.7); }
.ck-date-tab--disabled { opacity: 0.45; cursor: not-allowed; }
.ck-date-tab:has(.ck-date-tab__input:focus-visible) { outline: 2px solid var(--ck-color-focus); outline-offset: 2px; }
</style>
