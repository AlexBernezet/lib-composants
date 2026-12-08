<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'

/** Dépôt d'une image (glisser-déposer ou « parcourir »), avec aperçu, remplacement et retrait. */
export interface CkFileDropProps {
  label?: string
  hint?: string
  /** Message d'erreur fourni par le parent (prioritaire sur les erreurs de validation internes). */
  error?: string
  /** Types acceptés, syntaxe de l'attribut accept (types MIME, jokers « image/* », extensions « .png »). */
  accept?: string
  /** Proportions de la zone (syntaxe aspect-ratio), ex. « 16/10 ». */
  ratio?: string
  /** Taille maximale en Mo. */
  maxSizeMb?: number
  required?: boolean
  disabled?: boolean
  id?: string
  name?: string
  /** Texte alternatif de l'aperçu. */
  previewAlt?: string
  dropText?: string
  browseText?: string
  replaceText?: string
  removeText?: string
}

const props = withDefaults(defineProps<CkFileDropProps>(), {
  accept: 'image/png,image/jpeg,image/webp',
  dropText: 'Déposez une image ici',
  browseText: 'parcourir',
  replaceText: 'Remplacer',
  removeText: 'Retirer',
  previewAlt: '',
})

/** Fichier choisi, ou URL d'une image déjà enregistrée ; null une fois retirée. */
const model = defineModel<File | string | null>({ default: null })
const emit = defineEmits<{ error: [message: string, file: File] }>()

const autoId = useId()
const inputId = computed(() => props.id ?? `ck-file-drop-${autoId}`)
const input = ref<HTMLInputElement | null>(null)
const dragging = ref(false)
const internalError = ref('')
const shownError = computed(() => props.error || internalError.value)

// — Aperçu : URL d'objet pour un File, révoquée à chaque changement —
const objectUrl = ref<string | null>(null)
function revoke() {
  if (objectUrl.value) URL.revokeObjectURL(objectUrl.value)
  objectUrl.value = null
}
watch(
  model,
  (value) => {
    revoke()
    if (typeof File !== 'undefined' && value instanceof File && typeof URL.createObjectURL === 'function') {
      objectUrl.value = URL.createObjectURL(value)
    }
  },
  { immediate: true },
)
onBeforeUnmount(revoke)
const previewSrc = computed(() => (typeof model.value === 'string' ? model.value : objectUrl.value))
const filled = computed(() => !!model.value)

// — Validation —
const acceptList = computed(() => props.accept.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean))
const formatsLabel = computed(() =>
  acceptList.value
    .map((a) => (a.startsWith('.') ? a.slice(1) : a.split('/')[1] ?? a))
    .map((a) => (a === '*' ? 'image' : a === 'jpeg' ? 'JPG' : a.toUpperCase()))
    .filter((a, i, all) => all.indexOf(a) === i),
)
const autoHint = computed(() => {
  const formats = formatsLabel.value
  const list = formats.length > 1 ? `${formats.slice(0, -1).join(', ')} ou ${formats.at(-1)}` : formats[0] ?? ''
  return [list, props.maxSizeMb ? `${props.maxSizeMb} Mo max.` : ''].filter(Boolean).join(' · ')
})

function accepted(file: File): boolean {
  if (!acceptList.value.length) return true
  const type = file.type.toLowerCase()
  const name = file.name.toLowerCase()
  return acceptList.value.some((a) =>
    a.startsWith('.') ? name.endsWith(a) : a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : type === a,
  )
}

function take(file: File | undefined) {
  if (!file) return
  let message = ''
  if (!accepted(file)) message = `Format non accepté. Formats possibles : ${formatsLabel.value.join(', ')}.`
  else if (props.maxSizeMb && file.size > props.maxSizeMb * 1024 * 1024)
    message = `Fichier trop lourd : ${props.maxSizeMb} Mo maximum.`
  if (message) {
    internalError.value = message
    emit('error', message, file)
    return
  }
  internalError.value = ''
  model.value = file
}

function onChange(e: Event) {
  const el = e.target as HTMLInputElement
  take(el.files?.[0])
  el.value = '' // permet de choisir à nouveau le même fichier
}
function onDrop(e: DragEvent) {
  dragging.value = false
  if (props.disabled) return
  take(e.dataTransfer?.files?.[0])
}
function onDragOver(e: DragEvent) {
  if (props.disabled) return
  dragging.value = true
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'
}
function browse() {
  input.value?.click()
}
function remove() {
  internalError.value = ''
  model.value = null
  input.value?.focus()
}

const describedBy = computed(() => (shownError.value ? `${inputId.value}-error` : `${inputId.value}-hint`))
</script>

<template>
  <div class="ck-field ck-file-drop" :class="{ 'ck-field--invalid': shownError, 'ck-field--disabled': disabled }">
    <span v-if="label" :id="`${inputId}-label`" class="ck-field__label">
      {{ label }}<span v-if="required" class="ck-field__required" aria-hidden="true">*</span>
    </span>
    <div
      class="ck-file-drop__zone"
      :class="{ 'ck-file-drop__zone--dragging': dragging, 'ck-file-drop__zone--filled': filled }"
      :style="ratio ? { aspectRatio: ratio } : undefined"
      @dragenter.prevent="onDragOver"
      @dragover.prevent="onDragOver"
      @dragleave.prevent="dragging = false"
      @drop.prevent="onDrop"
    >
      <input
        :id="inputId"
        ref="input"
        type="file"
        class="ck-visually-hidden ck-file-drop__input"
        :name="name"
        :accept="accept"
        :required="required && !filled"
        :disabled="disabled"
        :aria-labelledby="label ? `${inputId}-label` : undefined"
        :aria-describedby="describedBy"
        :aria-invalid="shownError ? true : undefined"
        @change="onChange"
      />
      <template v-if="filled">
        <img v-if="previewSrc" :src="previewSrc" :alt="previewAlt" class="ck-file-drop__preview" />
        <div class="ck-file-drop__actions">
          <button type="button" class="ck-file-drop__action ck-focus-ring" :disabled="disabled" @click="browse">{{ replaceText }}</button>
          <button type="button" class="ck-file-drop__action ck-file-drop__action--danger ck-focus-ring" :disabled="disabled" @click="remove">{{ removeText }}</button>
        </div>
      </template>
      <div v-else class="ck-file-drop__empty">
        <p>{{ dropText }}</p>
        <p class="ck-file-drop__or">ou <label :for="inputId" class="ck-file-drop__browse">{{ browseText }}</label></p>
      </div>
    </div>
    <p v-if="shownError" :id="`${inputId}-error`" class="ck-field__message ck-field__message--error" role="alert">{{ shownError }}</p>
    <p v-else :id="`${inputId}-hint`" class="ck-field__message">{{ hint ?? autoHint }}</p>
  </div>
</template>

<style>
.ck-file-drop__zone {
  position: relative;
  display: grid;
  min-height: 12rem;
  overflow: hidden;
  border: 1.5px dashed var(--ck-color-border-field);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-sand-100);
  transition: border-color var(--ck-duration-fast) var(--ck-easing), background-color var(--ck-duration-fast) var(--ck-easing);
}
.ck-file-drop__zone--filled { border-style: solid; border-color: var(--ck-color-border); background: var(--ck-color-surface); }
.ck-file-drop__zone--dragging { border-color: var(--ck-color-focus); background: var(--ck-color-sand-200); }
.ck-file-drop__zone:has(.ck-file-drop__input:focus-visible) { border-color: var(--ck-color-focus); box-shadow: 0 0 0 3px var(--ck-color-focus-ring); }
.ck-field--invalid .ck-file-drop__zone { border-color: var(--ck-color-danger); }
.ck-field--disabled .ck-file-drop__zone { opacity: 0.6; }
.ck-file-drop__empty {
  display: grid;
  place-content: center;
  gap: var(--ck-space-1);
  padding: var(--ck-space-5);
  color: var(--ck-color-text-muted);
  text-align: center;
}
.ck-file-drop__empty p { margin: 0; }
.ck-file-drop__browse {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding-inline: var(--ck-space-1);
  color: var(--ck-color-link);
  font-weight: var(--ck-font-weight-semibold);
  text-decoration: underline;
  text-underline-offset: 0.2em;
  cursor: pointer;
}
.ck-field--disabled .ck-file-drop__browse { cursor: not-allowed; }
.ck-file-drop__preview { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top center; }
.ck-file-drop__actions {
  position: absolute;
  right: var(--ck-space-3);
  bottom: var(--ck-space-3);
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--ck-space-2);
}
.ck-file-drop__action {
  min-height: 2.75rem;
  padding: 0 var(--ck-space-4);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-full);
  background: var(--ck-color-surface);
  box-shadow: var(--ck-shadow-sm);
  color: var(--ck-color-text);
  font: inherit;
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-medium);
  cursor: pointer;
}
.ck-file-drop__action:hover:not(:disabled) { background: var(--ck-color-sand-100); }
.ck-file-drop__action--danger { color: var(--ck-color-danger-strong); }
</style>
