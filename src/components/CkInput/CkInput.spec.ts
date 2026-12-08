import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkInput from './CkInput.vue'

describe('CkInput', () => {
  it('relie le label et met à jour le v-model', async () => {
    const w = mount(CkInput, {
      props: { label: 'Email', modelValue: '', 'onUpdate:modelValue': (v: string | number) => w.setProps({ modelValue: v }) },
    })
    const input = w.get('input')
    expect(w.get('label').attributes('for')).toBe(input.attributes('id'))
    await input.setValue('a@b.fr')
    expect(w.props('modelValue')).toBe('a@b.fr')
  })

  it('expose l’erreur aux technologies d’assistance', () => {
    const w = mount(CkInput, { props: { label: 'Email', error: 'Adresse invalide' } })
    const input = w.get('input')
    expect(input.attributes('aria-invalid')).toBe('true')
    const errorId = input.attributes('aria-describedby')!
    expect(w.get(`[id="${errorId}"]`).text()).toBe('Adresse invalide')
  })

  it('compteur de caractères : maxlength natif par défaut', () => {
    const w = mount(CkInput, { props: { label: 'Titre', modelValue: 'Bonjour', maxlength: 60, showCount: true, hint: 'Aide' } })
    const input = w.get('input')
    expect(input.attributes('maxlength')).toBe('60')
    expect(w.get('.ck-field__count').text()).toBe('7 / 60')
    expect(input.attributes('aria-describedby')).toContain(w.get('.ck-field__count').attributes('id'))
    expect(w.get('[aria-live="polite"]').text()).toBe('')
  })

  it('limite souple : on peut dépasser, le compteur passe en erreur et l’annonce', () => {
    const w = mount(CkInput, { props: { label: 'Titre', modelValue: 'x'.repeat(63), maxlength: 60, showCount: true, softLimit: true } })
    const input = w.get('input')
    expect(input.attributes('maxlength')).toBeUndefined()
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(w.get('.ck-field__count').classes()).toContain('ck-field__count--over')
    expect(w.get('[aria-live="polite"]').text()).toContain('3 caractères de trop')
  })

  it('sans showCount, le rendu ne change pas', () => {
    const w = mount(CkInput, { props: { label: 'Email', hint: 'Aide' } })
    expect(w.find('.ck-field__footer').exists()).toBe(false)
    expect(w.find('.ck-field__count').exists()).toBe(false)
  })
})
