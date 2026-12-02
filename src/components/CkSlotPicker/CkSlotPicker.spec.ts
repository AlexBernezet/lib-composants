import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkSlotPicker from './CkSlotPicker.vue'

const items = [
  { value: '10:00', label: '10h – 10h30', remaining: 0 },
  { value: '11:00', label: '11h – 11h30', remaining: 1 },
  { value: '11:30', label: '11h30 – 12h', remaining: 24 },
]

describe('CkSlotPicker', () => {
  it('désactive les créneaux complets et accorde « place »', () => {
    const w = mount(CkSlotPicker, { props: { items, label: 'Créneau' } })
    const radios = w.findAll('input[type="radio"]')
    expect(radios[0]!.attributes('disabled')).toBeDefined()
    expect(w.text()).toContain('Complet')
    expect(w.text()).toContain('1 place')
    expect(w.text()).toContain('24 places')
  })

  it('met à jour le v-model au choix d’un créneau', async () => {
    const w = mount(CkSlotPicker, {
      props: { items, label: 'Créneau', modelValue: undefined, 'onUpdate:modelValue': (v?: string) => w.setProps({ modelValue: v }) },
    })
    await w.findAll('input[type="radio"]')[2]!.setValue()
    expect(w.props('modelValue')).toBe('11:30')
    expect(w.findAll('.ck-slot')[2]!.classes()).toContain('ck-slot--selected')
  })
})
