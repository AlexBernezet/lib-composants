<script setup lang="ts">
import CkIcon from '../CkIcon/CkIcon.vue'
import type { IconName } from '../CkIcon/icons'

/** Encart sable avec pictogramme : créneau choisi, adresse de retrait… */
export interface CkInfoBoxProps {
  icon?: IconName
  title?: string
  text?: string
}

defineProps<CkInfoBoxProps>()
</script>

<template>
  <div class="ck-info-box">
    <CkIcon v-if="icon" :name="icon" class="ck-info-box__icon" size="1.25rem" />
    <div class="ck-info-box__content">
      <p v-if="title" class="ck-info-box__title">{{ title }}</p>
      <p v-if="text" class="ck-info-box__text">{{ text }}</p>
      <slot />
    </div>
  </div>
</template>

<style>
.ck-info-box {
  display: flex;
  align-items: flex-start;
  gap: var(--ck-space-3);
  padding: var(--ck-space-4);
  border-radius: var(--ck-radius-lg);
  background: var(--ck-color-surface-sunken);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-info-box__icon { margin-top: 1px; color: var(--ck-color-link); }
.ck-info-box__content { display: grid; gap: 2px; min-width: 0; }
.ck-info-box__title { margin: 0; font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-semibold); }
.ck-info-box__text { margin: 0; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); }
</style>
