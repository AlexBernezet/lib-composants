import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkStatusBadge from './CkStatusBadge.vue'

describe('CkStatusBadge', () => {
  it('statuts de commande inchangés', () => {
    const w = mount(CkStatusBadge, { props: { status: 'ready' } })
    expect(w.text()).toBe('Prête')
    expect(w.classes()).toContain('ck-badge--success')
    expect(w.classes()).toContain('ck-badge--sm')
    expect(w.find('.ck-badge__dot').exists()).toBe(true)
  })

  it('statut libre : tone + label', () => {
    const w = mount(CkStatusBadge, { props: { tone: 'brand', label: 'Publiée' } })
    expect(w.text()).toBe('Publiée')
    expect(w.classes()).toContain('ck-badge--brand')
  })

  it('statut libre via slot, sans pastille', () => {
    const w = mount(CkStatusBadge, { props: { dot: false }, slots: { default: 'Brouillon' } })
    expect(w.text()).toBe('Brouillon')
    expect(w.classes()).toContain('ck-badge--neutral')
    expect(w.find('.ck-badge__dot').exists()).toBe(false)
  })
})
