<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import { useCharCount } from '../../composables/useCharCount'

export interface CkTextareaProps {
  label?: string
  placeholder?: string
  hint?: string
  error?: string
  rows?: number
  /** Nombre maximal de caractères (bloque la saisie, sauf avec softLimit). */
  maxlength?: number
  /** Affiche le compteur « 47 / 160 » sous le champ. */
  showCount?: boolean
  /** Limite souple : la saisie peut dépasser maxlength, le compteur passe alors en erreur. */
  softLimit?: boolean
  /** code = fond sombre « four éteint », DM Mono, sans correcteur orthographique. */
  variant?: 'default' | 'code'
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
const count = useCharCount(model, () => props)
const describedBy = computed(() => {
  const ids: string[] = []
  if (props.error) ids.push(`${inputId.value}-error`)
  else if (props.hint) ids.push(`${inputId.value}-hint`)
  if (count.visible.value) ids.push(`${inputId.value}-count`)
  return ids.length ? ids.join(' ') : undefined
})
</script>

<template>
  <div
    class="ck-field ck-field--md"
    :class="{ 'ck-field--invalid': error, 'ck-field--disabled': disabled, 'ck-field--code': variant === 'code' }"
    v-bind="rootAttrs"
  >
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
        :maxlength="count.nativeMaxlength.value"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :spellcheck="variant === 'code' ? false : undefined"
        :autocapitalize="variant === 'code' ? 'off' : undefined"
        :aria-invalid="error || count.over.value ? true : undefined"
        :aria-describedby="describedBy"
      />
    </div>
    <div v-if="count.visible.value" class="ck-field__footer">
      <p v-if="error" :id="`${inputId}-error`" class="ck-field__message ck-field__message--error" role="alert">{{ error }}</p>
      <p v-else-if="hint" :id="`${inputId}-hint`" class="ck-field__message">{{ hint }}</p>
      <p :id="`${inputId}-count`" class="ck-field__message ck-field__count" :class="{ 'ck-field__count--over': count.over.value }">{{ count.text.value }}</p>
      <span class="ck-visually-hidden" aria-live="polite">{{ count.liveText.value }}</span>
    </div>
    <template v-else>
      <p v-if="error" :id="`${inputId}-error`" class="ck-field__message ck-field__message--error" role="alert">{{ error }}</p>
      <p v-else-if="hint" :id="`${inputId}-hint`" class="ck-field__message">{{ hint }}</p>
    </template>
  </div>
</template>
