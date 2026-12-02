import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkPrepPanel from './CkPrepPanel.vue'

const items = [
  { name: 'Le Classique', count: 34 },
  { name: 'Triple chocolat', count: 17 },
  { name: 'Vanille', count: 0 },
]

describe('CkPrepPanel', () => {
  it('dimensionne les jauges sur la plus grande quantité', () => {
    const w = mount(CkPrepPanel, { props: { title: 'À préparer', items } })
    const bars = w.findAll('.ck-prep__bar > span').map((b) => b.attributes('style'))
    expect(bars[0]).toContain('width: 100%')
    expect(bars[1]).toContain('width: 50%')
    expect(w.find('.ck-prep__toggle').exists()).toBe(false)
  })

  it('masque les saveurs à 0 et se replie', async () => {
    const w = mount(CkPrepPanel, {
      props: { title: 'À préparer', items, hideEmpty: true, collapsible: true, open: true, 'onUpdate:open': (v: boolean) => w.setProps({ open: v }) },
    })
    expect(w.text()).not.toContain('Vanille')
    const toggle = w.get('.ck-prep__toggle')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    await toggle.trigger('click')
    expect(w.props('open')).toBe(false)
    expect(w.classes()).toContain('ck-prep--closed')
  })
})
