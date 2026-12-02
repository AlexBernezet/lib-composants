import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkStickyBar from './CkStickyBar.vue'

describe('CkStickyBar', () => {
  it('affiche le total et émet action sans lien', async () => {
    const w = mount(CkStickyBar, { props: { label: '6 cookies', total: { amountCents: 2200 } } })
    expect(w.text()).toMatch(/22,00\s€/)
    await w.get('button').trigger('click')
    expect(w.emitted('action')).toHaveLength(1)
  })

  it('ne rend rien quand hidden', () => {
    const w = mount(CkStickyBar, { props: { label: '0 cookie', total: { amountCents: 0 }, hidden: true } })
    expect(w.find('.ck-sticky-bar').exists()).toBe(false)
  })
})
