import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkWeekBand from './CkWeekBand.vue'

describe('CkWeekBand', () => {
  it('ouvre samedi et dimanche par défaut et nomme les jours fermés', () => {
    const w = mount(CkWeekBand, { props: { title: 'Ouvert seulement le weekend' } })
    const open = w.findAll('.ck-week-band__day--open')
    expect(open).toHaveLength(2)
    expect(open[0]!.text()).toContain('Ouvert')
    expect(w.findAll('.ck-week-band__day')[0]!.text()).toContain('fermé')
  })
})
