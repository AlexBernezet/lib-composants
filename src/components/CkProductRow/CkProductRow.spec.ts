import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkProductRow from './CkProductRow.vue'
import CkSegmented from '../CkSegmented/CkSegmented.vue'
import CkChip from '../CkChip/CkChip.vue'
import CkSlotEditRow from '../CkSlotEditRow/CkSlotEditRow.vue'

describe('Composants admin', () => {
  it('CkProductRow : prix formaté, bascule de vente et modification', async () => {
    const w = mount(CkProductRow, { props: { name: 'Le Classique', price: { amountCents: 350 }, onSale: true } })
    expect(w.text()).toContain('3,50')
    await w.find('input[role="switch"]').setValue(false)
    expect(w.emitted('update:onSale')![0]).toEqual([false])
    await w.find('[aria-label="Modifier Le Classique"]').trigger('click')
    expect(w.emitted('edit')).toHaveLength(1)
  })

  it('CkSegmented : radios natifs', async () => {
    const w = mount(CkSegmented, { props: { label: 'Durée', modelValue: 30, options: [{ value: 15, label: '15 min' }, { value: 30, label: '30 min' }] } })
    expect(w.find('[role="radiogroup"]').attributes('aria-label')).toBe('Durée')
    await w.findAll('input')[0]!.setValue()
    expect(w.emitted('update:modelValue')![0]).toEqual([15])
  })

  it('CkChip : aria-pressed', async () => {
    const w = mount(CkChip, { props: { label: 'Gluten', modelValue: false } })
    expect(w.attributes('aria-pressed')).toBe('false')
    await w.trigger('click')
    expect(w.emitted('update:modelValue')![0]).toEqual([true])
  })

  it('CkSlotEditRow : remplissage et fermeture', async () => {
    const w = mount(CkSlotEditRow, { props: { label: '10h – 10h30', booked: 18, capacity: 24, open: true } })
    expect(w.text()).toContain('18 / 24 réservés')
    await w.setProps({ open: false })
    expect(w.text()).toContain('fermé aux nouvelles commandes')
  })
})
