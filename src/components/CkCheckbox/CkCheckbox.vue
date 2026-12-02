<script setup lang="ts">
import { computed, useId } from 'vue'

export interface CkCheckboxProps {
  label?: string
  disabled?: boolean
  id?: string
  name?: string
  value?: string
}

const props = defineProps<CkCheckboxProps>()
const model = defineModel<boolean>({ default: false })

const autoId = useId()
const inputId = computed(() => props.id ?? `ck-checkbox-${autoId}`)
</script>

<template>
  <label class="ck-checkbox" :class="{ 'ck-checkbox--disabled': disabled }" :for="inputId">
    <input
      :id="inputId"
      v-model="model"
      class="ck-checkbox__input"
      type="checkbox"
      :name="name"
      :value="value"
      :disabled="disabled"
    />
    <span class="ck-checkbox__box" aria-hidden="true">
      <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </span>
    <span class="ck-checkbox__label"><slot>{{ label }}</slot></span>
  </label>
</template>

<style>
.ck-checkbox {
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: var(--ck-space-2);
  font-family: var(--ck-font-sans);
  font-size: var(--ck-font-size-md);
  color: var(--ck-color-text);
  cursor: pointer;
}
.ck-checkbox__input { position: absolute; opacity: 0; width: 1.25rem; height: 1.25rem; margin: 0; }
.ck-checkbox__box {
  flex: none;
  display: inline-flex;
  width: 1.25rem;
  height: 1.25rem;
  border: 1.5px solid var(--ck-color-border-field);
  border-radius: var(--ck-radius-sm);
  background: var(--ck-color-surface);
  color: transparent;
  transition: background-color var(--ck-duration-fast) var(--ck-easing), border-color var(--ck-duration-fast) var(--ck-easing);
}
.ck-checkbox__box svg { width: 100%; height: 100%; }
.ck-checkbox__input:checked + .ck-checkbox__box {
  background: var(--ck-color-primary);
  border-color: var(--ck-color-primary);
  color: var(--ck-color-primary-contrast);
}
.ck-checkbox__input:focus-visible + .ck-checkbox__box {
  outline: 2px solid var(--ck-color-focus);
  outline-offset: 2px;
}
.ck-checkbox--disabled { opacity: 0.55; cursor: not-allowed; }
.ck-checkbox__label { line-height: 1.25rem; }
</style>
