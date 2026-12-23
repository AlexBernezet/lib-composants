<script setup lang="ts">
/**
 * Éditeur de texte riche volontairement limité : gras, italique, intertitre (H3), liste à puces, lien.
 * Repose sur Tiptap (dépendance optionnelle) : il est exporté par l'entrée séparée « @cookies/ui/rich-text-editor »
 * pour ne pas alourdir les sites qui ne s'en servent pas. Styles : dans « @cookies/ui/style.css ».
 */
import { computed, nextTick, onBeforeUnmount, ref, shallowRef, useId, watch } from 'vue'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'

export interface CkRichTextEditorProps {
  label?: string
  hint?: string
  error?: string
  placeholder?: string
  /** Hauteur minimale de la zone de saisie (CSS). */
  minHeight?: string
  disabled?: boolean
  required?: boolean
  /** Affiche « (facultatif) » après le libellé. */
  optional?: boolean
  id?: string
}

const props = withDefaults(defineProps<CkRichTextEditorProps>(), { minHeight: '10rem' })
/** HTML produit (chaîne vide si rien n'est saisi). */
const model = defineModel<string>({ default: '' })

const autoId = useId()
const baseId = computed(() => props.id ?? `ck-rte-${autoId}`)
const describedBy = computed(() =>
  props.error ? `${baseId.value}-error` : props.hint ? `${baseId.value}-hint` : undefined,
)

// Compteur incrémenté à chaque transaction : rafraîchit l'état aria-pressed des boutons.
const tick = ref(0)
const linkPanel = ref(false)
const linkUrl = ref('')
const linkInput = ref<HTMLInputElement | null>(null)

function contentAttributes() {
  const attrs: Record<string, string> = {
    id: baseId.value,
    role: 'textbox',
    'aria-multiline': 'true',
    class: 'ck-rte__content',
  }
  if (props.label) attrs['aria-labelledby'] = `${baseId.value}-label`
  if (describedBy.value) attrs['aria-describedby'] = describedBy.value
  if (props.error) attrs['aria-invalid'] = 'true'
  if (props.required) attrs['aria-required'] = 'true'
  if (props.placeholder) attrs['aria-placeholder'] = props.placeholder
  return attrs
}

const editor = useEditor({
  content: model.value,
  editable: !props.disabled,
  extensions: [
    StarterKit.configure({
      heading: { levels: [3] },
      blockquote: false,
      code: false,
      codeBlock: false,
      horizontalRule: false,
      orderedList: false,
      strike: false,
      underline: false,
      trailingNode: false,
      link: {
        openOnClick: false,
        autolink: true,
        defaultProtocol: 'https',
        HTMLAttributes: { rel: 'noopener', target: null },
      },
    }),
  ],
  editorProps: {
    attributes: contentAttributes(),
    handleKeyDown: (_view, event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openLink()
        return true
      }
      return false
    },
  },
  onUpdate: ({ editor: e }) => {
    model.value = e.isEmpty ? '' : e.getHTML()
  },
  onTransaction: () => {
    tick.value++
  },
})

// Garde la valeur externe et les attributs ARIA synchronisés.
watch(model, (value) => {
  const e = editor.value
  if (!e) return
  const current = e.isEmpty ? '' : e.getHTML()
  if (value !== current) e.commands.setContent(value || '', { emitUpdate: false })
})
watch(
  () => [props.disabled, props.error, props.hint, props.label, props.placeholder, props.required],
  () => {
    const e = editor.value
    if (!e) return
    e.setEditable(!props.disabled, false)
    e.setOptions({ editorProps: { ...e.options.editorProps, attributes: contentAttributes() } })
  },
)

type Action = 'bold' | 'italic' | 'heading' | 'bulletList' | 'link'
const actions: { name: Action; text: string; label: string; shortcut?: string }[] = [
  { name: 'bold', text: 'G', label: 'Gras', shortcut: 'Control+B' },
  { name: 'italic', text: 'I', label: 'Italique', shortcut: 'Control+I' },
  { name: 'heading', text: 'Intertitre', label: 'Intertitre' },
  { name: 'bulletList', text: '•≡', label: 'Liste à puces', shortcut: 'Control+Shift+8' },
  { name: 'link', text: 'Lien', label: 'Lien', shortcut: 'Control+K' },
]

function isActive(name: Action): boolean {
  void tick.value
  const e = editor.value
  if (!e) return false
  return name === 'heading' ? e.isActive('heading', { level: 3 }) : e.isActive(name)
}

function run(name: Action) {
  const e = editor.value
  if (!e || props.disabled) return
  const chain = e.chain().focus()
  if (name === 'bold') chain.toggleBold().run()
  else if (name === 'italic') chain.toggleItalic().run()
  else if (name === 'heading') chain.toggleHeading({ level: 3 }).run()
  else if (name === 'bulletList') chain.toggleBulletList().run()
  else openLink()
}

// — Lien : petit panneau sous la barre plutôt qu'une fenêtre prompt() —
function openLink() {
  const e = editor.value
  if (!e || props.disabled) return
  linkUrl.value = (e.getAttributes('link').href as string | undefined) ?? ''
  linkPanel.value = true
  nextTick(() => linkInput.value?.focus())
}
function closeLink() {
  linkPanel.value = false
  editor.value?.commands.focus()
}
function normalizeUrl(raw: string): string {
  const url = raw.trim()
  if (!url) return ''
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(url)) return url
  if (/^[\w-]+(\.[\w-]+)+/.test(url)) return `https://${url}`
  return ''
}
function applyLink() {
  const e = editor.value
  if (!e) return
  const href = normalizeUrl(linkUrl.value)
  const chain = e.chain().focus().extendMarkRange('link')
  if (href) chain.setLink({ href }).run()
  else chain.unsetLink().run()
  linkPanel.value = false
}
function removeLink() {
  editor.value?.chain().focus().extendMarkRange('link').unsetLink().run()
  linkPanel.value = false
}

// — Barre d'outils : navigation aux flèches (un seul arrêt de tabulation) —
const focusIndex = ref(0)
const toolbar = shallowRef<HTMLElement | null>(null)
function onToolbarKey(event: KeyboardEvent) {
  const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 }
  let next = focusIndex.value
  if (event.key in keys) next = (focusIndex.value + keys[event.key]! + actions.length) % actions.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = actions.length - 1
  else return
  event.preventDefault()
  focusIndex.value = next
  toolbar.value?.querySelectorAll<HTMLButtonElement>('button')[next]?.focus()
}

const isEmpty = computed(() => {
  void tick.value
  return editor.value ? editor.value.isEmpty : !model.value
})

onBeforeUnmount(() => editor.value?.destroy())
</script>

<template>
  <div class="ck-field ck-rte" :class="{ 'ck-field--invalid': error, 'ck-field--disabled': disabled }">
    <span v-if="label" :id="`${baseId}-label`" class="ck-field__label" @click="editor?.commands.focus()">
      {{ label }}<span v-if="required" class="ck-field__required" aria-hidden="true">*</span><span v-else-if="optional" class="ck-field__optional">(facultatif)</span>
    </span>
    <div class="ck-rte__box">
      <div
        ref="toolbar"
        class="ck-rte__toolbar"
        role="toolbar"
        :aria-label="label ? `Mise en forme : ${label}` : 'Mise en forme'"
        :aria-controls="baseId"
        @keydown="onToolbarKey"
      >
        <button
          v-for="(action, i) in actions"
          :key="action.name"
          type="button"
          class="ck-rte__button ck-focus-ring"
          :class="`ck-rte__button--${action.name}`"
          :tabindex="i === focusIndex ? 0 : -1"
          :aria-label="action.label"
          :aria-pressed="isActive(action.name)"
          :aria-keyshortcuts="action.shortcut"
          :disabled="disabled"
          @mousedown.prevent
          @focus="focusIndex = i"
          @click="run(action.name)"
        >
          <span aria-hidden="true">{{ action.text }}</span>
        </button>
      </div>
      <div v-if="linkPanel" class="ck-rte__link-panel" @keydown.esc.prevent="closeLink">
        <label :for="`${baseId}-link`" class="ck-visually-hidden">Adresse du lien</label>
        <input
          :id="`${baseId}-link`"
          ref="linkInput"
          v-model="linkUrl"
          type="url"
          inputmode="url"
          class="ck-rte__link-input"
          placeholder="https://"
          @keydown.enter.prevent="applyLink"
        />
        <button type="button" class="ck-rte__link-action ck-focus-ring" @click="applyLink">Appliquer</button>
        <button v-if="isActive('link')" type="button" class="ck-rte__link-action ck-focus-ring" @click="removeLink">Retirer</button>
        <button type="button" class="ck-rte__link-action ck-rte__link-action--ghost ck-focus-ring" @click="closeLink">Annuler</button>
      </div>
      <div class="ck-rte__area" :style="{ minHeight }">
        <p v-if="placeholder && isEmpty" class="ck-rte__placeholder" aria-hidden="true">{{ placeholder }}</p>
        <EditorContent :editor="editor" />
      </div>
    </div>
    <p v-if="error" :id="`${baseId}-error`" class="ck-field__message ck-field__message--error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="`${baseId}-hint`" class="ck-field__message">{{ hint }}</p>
  </div>
</template>
