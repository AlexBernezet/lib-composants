<script setup lang="ts">
import { computed, useId } from 'vue'

export interface CkSwitchProps {
  label?: string
  disabled?: boolean
  id?: string
  name?: string
  /** Libellé à gauche, interrupteur poussé à droite (listes de réglages). */
  spread?: boolean
}

const props = defineProps<CkSwitchProps>()
const model = defineModel<boolean>({ default: false })

const autoId = useId()
const inputId = computed(() => props.id ?? `ck-switch-${autoId}`)
</script>

<template>
  <label
    class="ck-switch"
    :class="{ 'ck-switch--spread': spread, 'ck-switch--disabled': disabled, 'ck-switch--off': !model }"
    :for="inputId"
  >
    <span class="ck-switch__label"><slot>{{ label }}</slot></span>
    <input :id="inputId" v-model="model" class="ck-switch__input" type="checkbox" role="switch" :name="name" :disabled="disabled" />
    <span class="ck-switch__track" aria-hidden="true"><span class="ck-switch__thumb" /></span>
  </label>
</template>

<style>
.ck-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--ck-space-3);
  font-family: var(--ck-font-sans);
  font-size: var(--ck-font-size-md);
  color: var(--ck-color-text);
  cursor: pointer;
}
.ck-switch--spread { display: flex; justify-content: space-between; }
.ck-switch--off .ck-switch__label { color: var(--ck-color-text-muted); }
.ck-switch__input { position: absolute; right: 0; width: 2.5rem; height: 1.5rem; margin: 0; opacity: 0; }
.ck-switch__track {
  flex: none;
  display: inline-flex;
  align-items: center;
  width: 2.5rem;
  height: 1.5rem;
  padding: 3px;
  box-sizing: border-box;
  border-radius: var(--ck-radius-full);
  background: var(--ck-color-sand-400);
  transition: background-color var(--ck-duration-normal) var(--ck-easing);
}
.ck-switch__thumb {
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 50%;
  background: var(--ck-color-surface);
  box-shadow: var(--ck-shadow-sm);
  transition: transform var(--ck-duration-normal) var(--ck-easing);
}
.ck-switch__input:checked + .ck-switch__track { background: var(--ck-color-primary); }
.ck-switch__input:checked + .ck-switch__track .ck-switch__thumb { transform: translateX(1rem); }
.ck-switch__input:focus-visible + .ck-switch__track { outline: 2px solid var(--ck-color-focus); outline-offset: 2px; }
.ck-switch--disabled { opacity: 0.55; cursor: not-allowed; }
</style>
