<script setup lang="ts">
import { computed } from 'vue'
import CkSwitch from '../CkSwitch/CkSwitch.vue'

/** Ligne de créneau éditable (admin, calendrier) : horaire, remplissage, interrupteur d'ouverture. */
export interface CkSlotEditRowProps {
  /** Ex. « 10h – 10h30 ». */
  label: string
  booked: number
  capacity: number
  disabled?: boolean
}

const props = defineProps<CkSlotEditRowProps>()
const open = defineModel<boolean>('open', { default: true })

const status = computed(() => (open.value ? `${props.booked} / ${props.capacity} réservés` : props.booked ? `${props.booked} réservés · fermé aux nouvelles commandes` : 'Fermé'))
const ratio = computed(() => (props.capacity ? Math.min(1, props.booked / props.capacity) : 0))
</script>

<template>
  <div class="ck-slot-edit" :class="{ 'ck-slot-edit--closed': !open, 'ck-slot-edit--full': open && booked >= capacity }">
    <div class="ck-slot-edit__text">
      <span class="ck-slot-edit__label">{{ label }}</span>
      <span class="ck-slot-edit__status">{{ status }}</span>
      <span class="ck-slot-edit__bar" aria-hidden="true"><span :style="{ width: `${ratio * 100}%` }" /></span>
    </div>
    <CkSwitch v-model="open" :disabled="disabled"><span class="ck-visually-hidden">Créneau {{ label }} ouvert</span></CkSwitch>
  </div>
</template>

<style>
.ck-slot-edit {
  display: flex;
  align-items: center;
  gap: var(--ck-space-3);
  padding: var(--ck-space-3) var(--ck-space-4);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-lg);
  background: var(--ck-color-surface);
  font-family: var(--ck-font-sans);
}
.ck-slot-edit__text { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ck-slot-edit__label { font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-semibold); color: var(--ck-color-text); }
.ck-slot-edit__status { font-size: var(--ck-font-size-xs); color: var(--ck-color-text-muted); }
.ck-slot-edit--full .ck-slot-edit__status { color: var(--ck-color-caramel-700); font-weight: var(--ck-font-weight-semibold); }
.ck-slot-edit__bar { display: block; width: min(100%, 7.5rem); height: 4px; border-radius: var(--ck-radius-full); background: var(--ck-color-sand-200); overflow: hidden; }
.ck-slot-edit__bar > span { display: block; height: 100%; border-radius: inherit; background: var(--ck-color-caramel-500); }
.ck-slot-edit--closed { background: var(--ck-color-bg); }
.ck-slot-edit--closed .ck-slot-edit__label { color: var(--ck-color-text-muted); }
.ck-slot-edit--closed .ck-slot-edit__bar > span { background: var(--ck-color-sand-500); }
</style>
