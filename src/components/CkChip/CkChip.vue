<script setup lang="ts">
import CkIcon from '../CkIcon/CkIcon.vue'

/** Puce à cocher (allergènes d'une saveur) : bouton à bascule, aria-pressed. */
export interface CkChipProps {
  label: string
  disabled?: boolean
}

defineProps<CkChipProps>()
const pressed = defineModel<boolean>({ default: false })
</script>

<template>
  <button
    type="button"
    class="ck-chip ck-focus-ring"
    :class="{ 'ck-chip--on': pressed }"
    :aria-pressed="pressed"
    :disabled="disabled"
    @click="pressed = !pressed"
  >
    <CkIcon v-if="pressed" name="check" size="0.95rem" />
    {{ label }}
  </button>
</template>

<style>
.ck-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 2rem;
  padding: 0 var(--ck-space-3);
  border: 1px dashed var(--ck-color-border-field);
  border-radius: var(--ck-radius-full);
  background: var(--ck-color-surface);
  color: var(--ck-color-text-muted);
  font-family: var(--ck-font-sans);
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-medium);
  cursor: pointer;
}
.ck-chip--on { border: 1px solid var(--ck-color-caramel-600); background: var(--ck-color-caramel-100); color: var(--ck-color-caramel-700); }
.ck-chip:disabled { opacity: 0.55; cursor: not-allowed; }
</style>
