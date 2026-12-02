<script setup lang="ts">
import { computed, useId } from 'vue'
import type { PrepItem } from '../../types'
import CkIcon from '../CkIcon/CkIcon.vue'

/** Panneau cacao « À préparer samedi » : quantités par saveur avec jauges. */
export interface CkPrepPanelProps {
  title: string
  items: PrepItem[]
  /** Valeur pleine de la jauge ; par défaut la plus grande quantité. */
  max?: number
  /** Repliable par un chevron : true partout, 'mobile' sous 768px seulement. */
  collapsible?: boolean | 'mobile'
  /** Masque les saveurs à 0. */
  hideEmpty?: boolean
}

const props = defineProps<CkPrepPanelProps>()
const open = defineModel<boolean>('open', { default: true })

const contentId = `ck-prep-${useId()}`
const visible = computed(() => (props.hideEmpty ? props.items.filter((i) => i.count > 0) : props.items))
const scale = computed(() => props.max ?? Math.max(1, ...props.items.map((i) => i.count)))
</script>

<template>
  <section
    class="ck-prep"
    :class="{
      'ck-prep--collapsible': collapsible === true,
      'ck-prep--collapsible-mobile': collapsible === 'mobile',
      'ck-prep--closed': collapsible && !open,
    }"
  >
    <header class="ck-prep__head">
      <h2 class="ck-prep__title">{{ title }}</h2>
      <button
        v-if="collapsible"
        type="button"
        class="ck-prep__toggle ck-focus-ring"
        :aria-expanded="open"
        :aria-controls="contentId"
        :aria-label="open ? `Replier ${title}` : `Déplier ${title}`"
        @click="open = !open"
      >
        <CkIcon name="chevron-down" size="1.25rem" />
      </button>
    </header>
    <ul :id="contentId" class="ck-prep__list">
      <li v-for="item in visible" :key="item.name" class="ck-prep__item">
        <span class="ck-prep__name">{{ item.name }}</span>
        <span class="ck-prep__count">{{ item.count }}</span>
        <span class="ck-prep__bar" aria-hidden="true"><span :style="{ width: `${Math.min(100, (item.count / scale) * 100)}%` }" /></span>
      </li>
    </ul>
  </section>
</template>

<style>
.ck-prep {
  padding: var(--ck-space-5);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-primary);
  color: var(--ck-color-text-on-dark);
  font-family: var(--ck-font-sans);
}
.ck-prep__head { display: flex; align-items: center; justify-content: space-between; gap: var(--ck-space-3); }
.ck-prep__title {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
}
.ck-prep__toggle {
  display: inline-grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.ck-prep--closed.ck-prep--collapsible .ck-prep__list { display: none; }
@media (max-width: 767.98px) {
  .ck-prep--closed.ck-prep--collapsible-mobile .ck-prep__list { display: none; }
}
@media (min-width: 768px) {
  .ck-prep--collapsible-mobile .ck-prep__toggle { display: none; }
}
.ck-prep__toggle .ck-icon { transition: transform var(--ck-duration-normal) var(--ck-easing); }
.ck-prep--closed .ck-prep__toggle .ck-icon { transform: rotate(-90deg); }
.ck-prep__list { display: grid; gap: var(--ck-space-4); margin: var(--ck-space-4) 0 0; padding: 0; list-style: none; }
.ck-prep__item { display: grid; grid-template-columns: 1fr auto; gap: var(--ck-space-2); font-size: var(--ck-font-size-sm); }
.ck-prep__name { opacity: 0.9; }
.ck-prep__count { color: var(--ck-color-accent); font-weight: var(--ck-font-weight-semibold); font-variant-numeric: tabular-nums; }
.ck-prep__bar { grid-column: 1 / -1; height: 5px; border-radius: var(--ck-radius-full); background: rgb(251 245 236 / 0.14); overflow: hidden; }
.ck-prep__bar > span { display: block; height: 100%; border-radius: inherit; background: var(--ck-color-accent); }
@media (min-width: 768px) {
  .ck-prep { padding: var(--ck-space-5) var(--ck-space-5) var(--ck-space-6); }
  .ck-prep__title { font-size: var(--ck-font-size-2xl); }
}
</style>
