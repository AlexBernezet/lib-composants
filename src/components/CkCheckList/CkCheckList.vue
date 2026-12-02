<script setup lang="ts">
import CkIcon from '../CkIcon/CkIcon.vue'

/** Arguments courts précédés d'une coche (« Paiement au retrait · Sans compte · Fait main »). */
export interface CkCheckListProps {
  items: string[]
  direction?: 'horizontal' | 'vertical'
}

withDefaults(defineProps<CkCheckListProps>(), { direction: 'horizontal' })
</script>

<template>
  <ul class="ck-check-list" :class="`ck-check-list--${direction}`">
    <li v-for="item in items" :key="item" class="ck-check-list__item">
      <CkIcon name="check" class="ck-check-list__icon" />{{ item }}
    </li>
  </ul>
</template>

<style>
.ck-check-list { display: flex; flex-wrap: wrap; gap: var(--ck-space-2) var(--ck-space-5); margin: 0; padding: 0; list-style: none; font-family: var(--ck-font-sans); font-size: var(--ck-font-size-sm); color: var(--ck-color-text); }
.ck-check-list--vertical { flex-direction: column; }
.ck-check-list__item { display: inline-flex; align-items: center; gap: var(--ck-space-2); }
.ck-check-list__icon { color: var(--ck-color-link); }
</style>
