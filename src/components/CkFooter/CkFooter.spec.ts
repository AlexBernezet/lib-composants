import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkFooter from './CkFooter.vue'

describe('CkFooter', () => {
  it('pickupLines : colonne « Retrait » inchangée', () => {
    const w = mount(CkFooter, { props: { pickupLines: ['1 rue X', 'Samedi 10h-13h'] } })
    const address = w.get('address')
    expect(address.get('.ck-footer__title').text()).toBe('Retrait')
    expect(address.findAll('.ck-footer__text').map((p) => p.text())).toEqual(['1 rue X', 'Samedi 10h-13h'])
  })

  it('infoLines + infoTitle', () => {
    const w = mount(CkFooter, { props: { infoLines: ['Lyon et à distance'], infoTitle: 'Zone', pickupLines: ['ignoré'] } })
    expect(w.get('address .ck-footer__title').text()).toBe('Zone')
    expect(w.get('address').text()).not.toContain('ignoré')
  })
})
