<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'

export interface CkTextareaProps {
  label?: string
  placeholder?: string
  hint?: string
  error?: string
  rows?: number
  maxlength?: number
  required?: boolean
  /** Affiche « (facultatif) » après le libellé. */
  optional?: boolean
  disabled?: boolean
  id?: string
  name?: string
}

const props = withDefaults(defineProps<CkTextareaProps>(), { rows: 3 })
const model = defineModel<string>({ default: '' })

defineOptions({ inheritAttrs: false })

// class et style vont sur la racine (placement dans une grille, marges) ; le reste sur le champ natif.
const attrs = useAttrs()
const rootAttrs = computed(() => ({ class: attrs.class, style: attrs.style }))
const fieldAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs
  return rest
})

const autoId = useId()
const inputId = computed(() => props.id ?? `ck-textarea-${autoId}`)
const describedBy = computed(() =>
  props.error ? `${inputId.value}-error` : props.hint ? `${inputId.value}-hint` : undefined,
)
</script>

<template>
  <div class="ck-field ck-field--md" :class="{ 'ck-field--invalid': error, 'ck-field--disabled': disabled }" v-bind="rootAttrs">
    <label v-if="label" :for="inputId" class="ck-field__label">
      {{ label }}<span v-if="required" class="ck-field__required" aria-hidden="true">*</span><span v-else-if="optional" class="ck-field__optional">(facultatif)</span>
    </label>
    <div class="ck-field__control">
      <textarea
        :id="inputId"
        v-model="model"
        v-bind="fieldAttrs"
        class="ck-field__input"
        :name="name"
        :rows="rows"
        :maxlength="maxlength"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="describedBy"
      />
    </div>
    <p v-if="error" :id="`${inputId}-error`" class="ck-field__message ck-field__message--error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="`${inputId}-hint`" class="ck-field__message">{{ hint }}</p>
  </div>
</template>
