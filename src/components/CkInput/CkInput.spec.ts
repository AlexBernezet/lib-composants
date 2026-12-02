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
})
