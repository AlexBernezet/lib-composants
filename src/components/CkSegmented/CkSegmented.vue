<script setup lang="ts" generic="T extends string | number">
import { useId } from 'vue'

export interface SegmentedOption<V extends string | number = string> {
  value: V
  label: string
}

/**
 * Choix unique parmi quelques options, en radios natifs (flèches du clavier).
 * segmented : pilule sable (« 15 min / 30 min / 1 h ») ; pills : filtres séparés (« Toutes · 5 »).
 */
export interface CkSegmentedProps<V extends string | number = string> {
  options: SegmentedOption<V>[]
  /** Nom accessible du groupe (ignoré si labelledby est fourni). */
  label?: string
  /** id d'un titre visible qui nomme déjà le groupe (legend, intertitre) : évite une double annonce. */
  labelledby?: string
  variant?: 'segmented' | 'pills'
  /** Occupe toute la largeur, options de même taille (segmented). */
  block?: boolean
  name?: string
}

const props = withDefaults(defineProps<CkSegmentedProps<T>>(), { variant: 'segmented' })
const model = defineModel<T>()
const groupName = props.name ?? `ck-seg-${useId()}`
</script>

<template>
  <div class="ck-segmented" :class="[`ck-segmented--${variant}`, { 'ck-segmented--block': block }]" role="radiogroup" :aria-label="labelledby ? undefined : label" :aria-labelledby="labelledby">
    <label v-for="o in options" :key="o.value" class="ck-segmented__option" :class="{ 'ck-segmented__option--on': model === o.value }">
      <input v-model="model" class="ck-visually-hidden" type="radio" :name="groupName" :value="o.value" />
      <span>{{ o.label }}</span>
    </label>
  </div>
</template>

<style>
.ck-segmented { display: inline-flex; font-family: var(--ck-font-sans); font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-semibold); }
.ck-segmented--block { display: flex; }
.ck-segmented__option { position: relative; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; color: var(--ck-color-text); }
.ck-segmented__option:has(input:focus-visible) { outline: 2px solid var(--ck-color-focus); outline-offset: 2px; }

.ck-segmented--segmented { gap: 2px; padding: 3px; border-radius: var(--ck-radius-full); background: var(--ck-color-sand-200); }
.ck-segmented--segmented .ck-segmented__option { min-height: 2.25rem; padding: 0 var(--ck-space-4); border-radius: var(--ck-radius-full); }
.ck-segmented--block .ck-segmented__option { flex: 1; }
.ck-segmented--segmented .ck-segmented__option--on { background: var(--ck-color-surface); box-shadow: var(--ck-shadow-sm); }

.ck-segmented--pills { flex-wrap: wrap; gap: var(--ck-space-2); }
.ck-segmented--pills .ck-segmented__option {
  min-height: 2.25rem;
  padding: 0 var(--ck-space-4);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-full);
  background: var(--ck-color-surface);
  transition: background-color var(--ck-duration-fast) var(--ck-easing);
}
.ck-segmented--pills .ck-segmented__option:hover:not(.ck-segmented__option--on) { border-color: var(--ck-color-sand-500); }
.ck-segmented--pills .ck-segmented__option--on { border-color: var(--ck-color-primary); background: var(--ck-color-primary); color: var(--ck-color-text-on-dark); }
</style>
