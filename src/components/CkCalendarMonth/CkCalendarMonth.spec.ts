import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkCalendarMonth from './CkCalendarMonth.vue'

const days = {
  '2026-12-05': { state: 'open' as const, info: '6 créneaux' },
  '2026-12-26': { state: 'closed' as const, info: 'Fermé · Noël' },
}

describe('CkCalendarMonth', () => {
  it('commence le lundi et ne rend cliquables que les jours fournis', () => {
    const w = mount(CkCalendarMonth, { props: { month: '2026-12', days } })
    const cells = w.findAll('td')
    // Décembre 2026 commence un mardi : une case du mois précédent.
    expect(cells[0]!.text()).toBe('30')
    expect(cells[1]!.text()).toBe('1')
    expect(w.findAll('button.ck-cal__day')).toHaveLength(2)
    expect(w.find('.ck-cal__day--closed').attributes('aria-label')).toContain('Fermé · Noël')
  })

  it('sélectionne un jour et change de mois', async () => {
    const w = mount(CkCalendarMonth, { props: { month: '2026-12', days } })
    await w.find('button.ck-cal__day').trigger('click')
    expect(w.emitted('update:selected')![0]).toEqual(['2026-12-05'])
    await w.find('[aria-label="Mois suivant"]').trigger('click')
    expect(w.emitted('update:month')![0]).toEqual(['2027-01'])
  })
})
