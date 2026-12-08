import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkSelect from './CkSelect.vue'

const options = [
  { value: 'vitrine', label: 'Site vitrine' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'app', label: 'Application', disabled: true },
]

describe('CkSelect', () => {
  it('select natif relié au label, v-model', async () => {
    const w = mount(CkSelect, {
      props: { label: 'Type de projet', options, modelValue: 'vitrine', 'onUpdate:modelValue': (v: string) => w.setProps({ modelValue: v }) },
    })
    const select = w.get('select')
    expect(w.get('label').attributes('for')).toBe(select.attributes('id'))
    expect((select.element as HTMLSelectElement).value).toBe('vitrine')
    await select.setValue('ecommerce')
    expect(w.props('modelValue')).toBe('ecommerce')
    expect(w.findAll('option')[2]!.attributes('disabled')).toBeDefined()
  })

  it('placeholder, erreur et facultatif', () => {
    const w = mount(CkSelect, { props: { label: 'Budget', options, placeholder: 'Choisir…', optional: true, error: 'Requis' } })
    expect(w.findAll('option')[0]!.text()).toBe('Choisir…')
    expect(w.get('label').text()).toContain('(facultatif)')
    const select = w.get('select')
    expect(select.attributes('aria-invalid')).toBe('true')
    expect(w.get(`[id="${select.attributes('aria-describedby')}"]`).text()).toBe('Requis')
  })
})
