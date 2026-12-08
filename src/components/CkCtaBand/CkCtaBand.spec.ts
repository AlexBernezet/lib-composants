import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkCtaBand from './CkCtaBand.vue'

describe('CkCtaBand', () => {
  it('affiche le titre, le texte et un bouton caramel', () => {
    const w = mount(CkCtaBand, { props: { title: 'Un projet ?', text: 'Parlons-en.', ctaLabel: 'Me contacter', ctaHref: '/contact' } })
    expect(w.get('h2').text()).toBe('Un projet ?')
    const a = w.get('a.ck-button')
    expect(a.attributes('href')).toBe('/contact')
    expect(a.classes()).toContain('ck-button--accent')
  })

  it('le slot actions remplace le bouton ; sans CTA, pas de zone d’actions', () => {
    const w = mount(CkCtaBand, { props: { title: 'T' }, slots: { actions: '<button>Autre</button>' } })
    expect(w.get('.ck-cta-band__actions').text()).toBe('Autre')
    expect(mount(CkCtaBand, { props: { title: 'T' } }).find('.ck-cta-band__actions').exists()).toBe(false)
  })
})
