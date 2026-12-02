import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkQuantityStepper from './CkQuantityStepper.vue'

describe('CkQuantityStepper', () => {
  it('incrémente et respecte le max', async () => {
    const w = mount(CkQuantityStepper, {
      props: { modelValue: 1, max: 2, 'onUpdate:modelValue': (v: number) => w.setProps({ modelValue: v }) },
    })
    const [, plus] = w.findAll('button')
    await plus!.trigger('click')
    expect(w.props('modelValue')).toBe(2)
    expect(plus!.attributes('disabled')).toBeDefined()
  })

  it('borne la saisie clavier au min', async () => {
    const w = mount(CkQuantityStepper, {
      props: { modelValue: 3, min: 1, 'onUpdate:modelValue': (v: number) => w.setProps({ modelValue: v }) },
    })
    await w.get('input').setValue('-5')
    expect(w.props('modelValue')).toBe(1)
  })
})
