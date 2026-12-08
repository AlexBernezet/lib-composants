import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkSidebarNav from './CkSidebarNav.vue'

const items = [
  { label: 'Études de cas', href: '/admin/etudes' },
  { label: 'Demandes de devis', href: '/admin/demandes', count: 2 },
  { label: 'Réglages', href: '/admin/reglages', count: 0 },
]

describe('CkSidebarNav', () => {
  it('nav étiqueté, élément courant et compteur', () => {
    const w = mount(CkSidebarNav, {
      props: { items, current: '/admin/etudes', title: 'Admin', label: 'Administration', footerLink: { label: '← Voir le site', href: '/' } },
    })
    expect(w.get('nav').attributes('aria-label')).toBe('Administration')
    const links = w.findAll('.ck-sidebar-nav__link')
    expect(links[0]!.attributes('aria-current')).toBe('page')
    expect(links[1]!.attributes('aria-current')).toBeUndefined()
    expect(links[1]!.get('.ck-sidebar-nav__count').text()).toBe('2')
    expect(links[2]!.find('.ck-sidebar-nav__count').exists()).toBe(false)
    expect(w.get('.ck-sidebar-nav__footer-link').attributes('href')).toBe('/')
    expect(w.get('.ck-sidebar-nav__title').text()).toBe('Admin')
  })
})
