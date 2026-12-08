import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkTextarea from './CkTextarea.vue'

describe('CkTextarea', () => {
  it('rendu par défaut inchangé (maxlength natif, pas de compteur)', () => {
    const w = mount(CkTextarea, { props: { label: 'Message', maxlength: 500 } })
    const ta = w.get('textarea')
    expect(ta.attributes('maxlength')).toBe('500')
    expect(ta.attributes('spellcheck')).toBeUndefined()
    expect(w.find('.ck-field__count').exists()).toBe(false)
    expect(w.classes()).not.toContain('ck-field--code')
  })

  it('compteur en limite souple', () => {
    const w = mount(CkTextarea, { props: { label: 'Description', modelValue: 'a'.repeat(161), maxlength: 160, showCount: true, softLimit: true } })
    expect(w.get('textarea').attributes('maxlength')).toBeUndefined()
    expect(w.get('.ck-field__count').text()).toBe('161 / 160')
    expect(w.get('[aria-live="polite"]').text()).toContain('1 caractère de trop')
  })

  it('variante code : sans correcteur orthographique', () => {
    const w = mount(CkTextarea, { props: { label: 'Extrait de code', variant: 'code' } })
    expect(w.classes()).toContain('ck-field--code')
    expect(w.get('textarea').attributes('spellcheck')).toBe('false')
  })
})
