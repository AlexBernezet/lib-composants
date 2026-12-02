import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkButton from './CkButton.vue'

describe('CkButton', () => {
  it('rend un bouton avec variante et taille', () => {
    const w = mount(CkButton, { props: { variant: 'outline', size: 'lg' }, slots: { default: 'Commander' } })
    expect(w.element.tagName).toBe('BUTTON')
    expect(w.classes()).toContain('ck-button--outline')
    expect(w.classes()).toContain('ck-button--lg')
    expect(w.text()).toBe('Commander')
  })

  it('rend un lien quand href est fourni', () => {
    const w = mount(CkButton, { props: { href: '/boutique' } })
    expect(w.element.tagName).toBe('A')
    expect(w.attributes('href')).toBe('/boutique')
  })

  it('est désactivé pendant le chargement', () => {
    const w = mount(CkButton, { props: { loading: true } })
    expect(w.attributes('disabled')).toBeDefined()
    expect(w.attributes('aria-busy')).toBe('true')
  })
})

describe('CkButton (flèche)', () => {
  it('ajoute la flèche décorative quand arrow est vrai', () => {
    const w = mount(CkButton, { props: { arrow: true }, slots: { default: 'Réserver' } })
    expect(w.find('.ck-button__arrow').attributes('aria-hidden')).toBe('true')
  })
})
