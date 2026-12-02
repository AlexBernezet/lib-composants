import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkOrderSummary from './CkOrderSummary.vue'

const lines = [
  { name: 'Le Classique', quantity: 4, unitPrice: { amountCents: 350 } },
  { name: 'Gros éclats', quantity: 2, unitPrice: { amountCents: 400 } },
]

describe('CkOrderSummary', () => {
  it('compte les cookies, additionne le total et émet confirm', async () => {
    const w = mount(CkOrderSummary, { props: { lines, pickup: { title: 'Samedi 5 décembre · 11h – 11h30' } } })
    expect(w.text()).toContain('6 cookies')
    expect(w.text()).toMatch(/14,00\s€/)
    expect(w.text()).toMatch(/22,00\s€/)
    expect(w.text()).toContain('Samedi 5 décembre')
    await w.get('button').trigger('click')
    expect(w.emitted('confirm')).toHaveLength(1)
  })

  it('désactive la confirmation quand la boîte est vide', () => {
    const w = mount(CkOrderSummary, { props: { lines: [] } })
    expect(w.text()).toContain('0 cookie')
    expect(w.text()).toContain('Ajoutez des cookies')
    expect(w.get('button').attributes('disabled')).toBeDefined()
  })
})
