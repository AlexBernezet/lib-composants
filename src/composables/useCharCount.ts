import { computed, type Ref } from 'vue'

/** Compteur de caractères partagé par CkInput et CkTextarea (props maxlength / showCount / softLimit). */
export function useCharCount(
  value: Ref<string | number | null | undefined>,
  options: () => { maxlength?: number; showCount?: boolean; softLimit?: boolean },
) {
  const length = computed(() => String(value.value ?? '').length)
  const visible = computed(() => !!options().showCount)
  const over = computed(() => {
    const max = options().maxlength
    return max !== undefined && length.value > max
  })
  const text = computed(() => {
    const max = options().maxlength
    return max !== undefined ? `${length.value} / ${max}` : String(length.value)
  })
  /** Message lu uniquement au dépassement (région aria-live polite). */
  const liveText = computed(() => {
    const max = options().maxlength
    if (!over.value || max === undefined) return ''
    const extra = length.value - max
    return `${extra} caractère${extra > 1 ? 's' : ''} de trop (limite conseillée : ${max})`
  })
  /** maxlength natif : bloque la saisie, sauf en limite souple. */
  const nativeMaxlength = computed(() => (options().softLimit ? undefined : options().maxlength))
  return { length, visible, over, text, liveText, nativeMaxlength }
}
