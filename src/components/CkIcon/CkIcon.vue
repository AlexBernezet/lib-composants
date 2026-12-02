<script setup lang="ts">
import { computed } from 'vue'
import { ICONS, type IconName } from './icons'

export interface CkIconProps {
  name: IconName
  /** Taille CSS (par défaut 1em : suit la taille du texte). */
  size?: string
  /** Libellé accessible ; sans libellé l'icône est décorative. */
  label?: string
}

const props = withDefaults(defineProps<CkIconProps>(), { size: '1em' })
const markup = computed(() => ICONS[props.name])
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- contenu statique issu de icons.ts -->
  <svg
    class="ck-icon"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
    v-html="markup"
  />
</template>

<style>
.ck-icon { flex: none; display: inline-block; vertical-align: middle; }
</style>
