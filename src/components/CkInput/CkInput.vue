<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import type { Size } from '../../types'

export interface CkInputProps {
  label?: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'search' | 'url' | 'time'
  placeholder?: string
  hint?: string
  /** Message d'erreur : passe le champ en état invalide. */
  error?: string
  size?: Size
  required?: boolean
  disabled?: boolean
  id?: string
  name?: string
  autocomplete?: string
  /** Affiche « (facultatif) » après le libellé. */
  optional?: boolean
}

const props = withDefaults(defineProps<CkInputProps>(), {
  type: 'text',
  size: 'md',
})

const model = defineModel<string | number>({ default: '' })

defineOptions({ inheritAttrs: false })

// class et style vont sur la racine (placement dans une grille, marges) ; le reste sur le champ natif.
const attrs = useAttrs()
const rootAttrs = computed(() => ({ class: attrs.class, style: attrs.style }))
const fieldAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs
  return rest
})

const autoId = useId()
const inputId = computed(() => props.id ?? `ck-input-${autoId}`)
const describedBy = computed(() => {
  const ids: string[] = []
  if (props.error) ids.push(`${inputId.value}-error`)
  else if (props.hint) ids.push(`${inputId.value}-hint`)
  return ids.length ? ids.join(' ') : undefined
})
</script>

<template>
  <div class="ck-field" :class="[`ck-field--${size}`, { 'ck-field--invalid': error, 'ck-field--disabled': disabled }]" v-bind="rootAttrs">
    <label v-if="label" :for="inputId" class="ck-field__label">
      {{ label }}<span v-if="required" class="ck-field__required" aria-hidden="true">*</span><span v-else-if="optional" class="ck-field__optional">(facultatif)</span>
    </label>
    <div class="ck-field__control">
      <span v-if="$slots.prefix" class="ck-field__affix"><slot name="prefix" /></span>
      <input
        :id="inputId"
        v-model="model"
        v-bind="fieldAttrs"
        class="ck-field__input"
        :type="type"
        :name="name"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :autocomplete="autocomplete"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="describedBy"
      />
      <span v-if="$slots.suffix" class="ck-field__affix"><slot name="suffix" /></span>
    </div>
    <p v-if="error" :id="`${inputId}-error`" class="ck-field__message ck-field__message--error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="`${inputId}-hint`" class="ck-field__message">{{ hint }}</p>
  </div>
</template>
