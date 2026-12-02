<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'

export interface CkModalProps {
  title?: string
  size?: 'sm' | 'md' | 'lg'
  /** Ferme la modale au clic sur le fond. */
  closeOnBackdrop?: boolean
  /** Masque le bouton de fermeture (×). */
  hideClose?: boolean
}

const props = withDefaults(defineProps<CkModalProps>(), {
  size: 'md',
  closeOnBackdrop: true,
})

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ close: [] }>()

defineSlots<{
  default?: () => unknown
  header?: () => unknown
  footer?: (props: { close: () => void }) => unknown
}>()

const dialog = ref<HTMLDialogElement | null>(null)
const titleId = `ck-modal-${useId()}-title`

function close() {
  open.value = false
}

// <dialog> natif : focus piégé, touche Échap et couche supérieure gérés par le navigateur.
function sync(isOpen: boolean) {
  const el = dialog.value
  if (!el) return
  if (isOpen && !el.open) el.showModal?.()
  else if (!isOpen && el.open) el.close?.()
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
}

function onNativeClose() {
  if (open.value) open.value = false
  emit('close')
}

function onCancel(event: Event) {
  event.preventDefault()
  close()
}

function onBackdropClick(event: MouseEvent) {
  if (props.closeOnBackdrop && event.target === dialog.value) close()
}

watch(open, sync)
onMounted(() => sync(open.value))
onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <dialog
    ref="dialog"
    class="ck-modal"
    :class="`ck-modal--${size}`"
    :aria-labelledby="title || $slots.header ? titleId : undefined"
    @close="onNativeClose"
    @cancel="onCancel"
    @click="onBackdropClick"
  >
    <div v-if="open" class="ck-modal__panel">
      <header v-if="title || $slots.header || !hideClose" class="ck-modal__header">
        <h2 v-if="title || $slots.header" :id="titleId" class="ck-modal__title">
          <slot name="header">{{ title }}</slot>
        </h2>
        <button v-if="!hideClose" type="button" class="ck-modal__close ck-focus-ring" aria-label="Fermer" @click="close">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" /></svg>
        </button>
      </header>
      <div class="ck-modal__body"><slot /></div>
      <footer v-if="$slots.footer" class="ck-modal__footer"><slot name="footer" :close="close" /></footer>
    </div>
  </dialog>
</template>

<style>
.ck-modal {
  width: calc(100% - 2 * var(--ck-space-4));
  max-height: calc(100dvh - 2 * var(--ck-space-6));
  padding: 0;
  border: 0;
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
  box-shadow: var(--ck-shadow-lg);
}
.ck-modal--sm { max-width: 400px; }
.ck-modal--md { max-width: 560px; }
.ck-modal--lg { max-width: 800px; }
.ck-modal::backdrop { background: rgb(46 28 18 / 0.5); }
.ck-modal[open] { animation: ck-modal-in var(--ck-duration-normal) var(--ck-easing); }
@keyframes ck-modal-in {
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
}
.ck-modal__panel { display: flex; flex-direction: column; }
.ck-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ck-space-4);
  padding: var(--ck-space-5) var(--ck-space-5) 0;
}
.ck-modal__title {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-2xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
  line-height: var(--ck-line-height-tight);
}
.ck-modal__close {
  display: inline-flex;
  margin-left: auto;
  width: 2rem;
  height: 2rem;
  padding: var(--ck-space-2);
  border: 0;
  border-radius: var(--ck-radius-full);
  background: transparent;
  color: var(--ck-color-text-muted);
  cursor: pointer;
}
.ck-modal__close:hover { background: var(--ck-color-sand-200); color: var(--ck-color-text); }
.ck-modal__body { padding: var(--ck-space-4) var(--ck-space-5); line-height: var(--ck-line-height-normal); }
.ck-modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--ck-space-2);
  padding: 0 var(--ck-space-5) var(--ck-space-5);
}
</style>
