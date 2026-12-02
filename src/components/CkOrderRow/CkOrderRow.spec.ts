import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkOrderRow from './CkOrderRow.vue'
import type { OrderStatus } from '../../types'

describe('CkOrderRow', () => {
  it('affiche le statut et le change au clic', async () => {
    const w = mount(CkOrderRow, {
      props: {
        customerName: 'Marie Durand',
        phone: '06 12 34 56 78',
        summary: '4 Classique · 2 Éclats',
        total: { amountCents: 2200 },
        status: 'pending' as OrderStatus,
        'onUpdate:status': (v: OrderStatus) => w.setProps({ status: v }),
      },
    })
    expect(w.text()).toContain('En attente')
    expect(w.text()).toMatch(/22,00\s€/)
    expect(w.get('a').attributes('href')).toBe('tel:0612345678')
    const ready = w.findAll('button').find((b) => b.text() === 'Prête')!
    await ready.trigger('click')
    expect(w.props('status')).toBe('ready')
    expect(ready.attributes('aria-pressed')).toBe('true')
    expect(w.text()).toContain('Prête')
  })

  it('ouvre le détail et affiche le commentaire', async () => {
    const w = mount(CkOrderRow, { props: { customerName: 'Léa Martin', summary: '6 Classique', total: { amountCents: 2100 }, status: 'pending', note: 'Boîte cadeau', openable: true } })
    expect(w.text()).toContain('Boîte cadeau')
    await w.find('[aria-label="Détail de la commande de Léa Martin"]').trigger('click')
    expect(w.emitted('open')).toHaveLength(1)
  })
})
