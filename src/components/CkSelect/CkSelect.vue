<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import type { Size } from '../../types'
import CkIcon from '../CkIcon/CkIcon.vue'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

/** Liste déroulante : <select> natif habillé comme CkInput. */
export interface CkSelectProps {
  options: SelectOption[]
  label?: string
  hint?: string
  /** Message d'erreur : passe le champ en état invalide. */
  error?: string
  /** Option vide affichée tant qu'aucune valeur n'est choisie. */
  placeholder?: string
  size?: Size
  required?: boolean
  disabled?: boolean
  id?: string
  name?: string
  autocomplete?: string
  /** Affiche « (facultatif) » après le libellé. */
  optional?: boolean
}

const props = withDefaults(defineProps<CkSelectProps>(), { size: 'md' })
const model = defineModel<string>({ default: '' })

defineOptions({ inheritAttrs: false })

// class et style vont sur la racine ; le reste sur le <select> natif.
const attrs = useAttrs()
const rootAttrs = computed(() => ({ class: attrs.class, style: attrs.style }))
const fieldAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs
  return rest
})

const autoId = useId()
const selectId = computed(() => props.id ?? `ck-select-${autoId}`)
const describedBy = computed(() =>
  props.error ? `${selectId.value}-error` : props.hint ? `${selectId.value}-hint` : undefined,
)
</script>

<template>
  <div
    class="ck-field ck-select"
    :class="[`ck-field--${size}`, { 'ck-field--invalid': error, 'ck-field--disabled': disabled, 'ck-select--empty': !model }]"
    v-bind="rootAttrs"
  >
    <label v-if="label" :for="selectId" class="ck-field__label">
      {{ label }}<span v-if="required" class="ck-field__required" aria-hidden="true">*</span><span v-else-if="optional" class="ck-field__optional">(facultatif)</span>
    </label>
    <div class="ck-field__control ck-select__control">
      <select
        :id="selectId"
        v-model="model"
        v-bind="fieldAttrs"
        class="ck-field__input ck-select__input"
        :name="name"
        :required="required"
        :disabled="disabled"
        :autocomplete="autocomplete"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="describedBy"
      >
        <option v-if="placeholder" value="" :disabled="required">{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value" :disabled="option.disabled">
          {{ option.label }}
        </option>
      </select>
      <CkIcon name="chevron-down" class="ck-select__chevron" size="1.25em" />
    </div>
    <p v-if="error" :id="`${selectId}-error`" class="ck-field__message ck-field__message--error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="`${selectId}-hint`" class="ck-field__message">{{ hint }}</p>
  </div>
</template>

<style>
.ck-select__control { position: relative; padding: 0; }
.ck-select__input {
  appearance: none;
  padding: 0 calc(var(--ck-space-4) + 1.75em) 0 var(--ck-space-4);
  cursor: pointer;
  border-radius: inherit;
}
.ck-select__input:disabled { cursor: not-allowed; }
.ck-select--empty .ck-select__input { color: var(--ck-color-text-subtle); }
.ck-select__input option { color: var(--ck-color-text); }
.ck-select__chevron { position: absolute; right: var(--ck-space-4); pointer-events: none; color: var(--ck-color-text); }
</style>
