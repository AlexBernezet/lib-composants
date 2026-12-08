import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkCaseCard from './CkCaseCard.vue'

describe('CkCaseCard', () => {
  it('featured : un seul lien, pastille, stack et cadre de navigateur', () => {
    const w = mount(CkCaseCard, {
      props: {
        variant: 'featured',
        title: 'Projet',
        href: '/realisations/projet',
        tag: 'Projet phare · e-commerce',
        stack: ['vue', 'typescript'],
        imageSrc: '/p.webp',
        imageAlt: 'Accueil',
        url: 'projet.fr',
      },
    })
    const links = w.findAll('a')
    expect(links).toHaveLength(1)
    expect(links[0]!.attributes('href')).toBe('/realisations/projet')
    expect(w.get('h3').text()).toBe('Projet')
    expect(w.get('.ck-case-card__stack').text()).toBe('vue · typescript')
    expect(w.find('.ck-browser-frame').exists()).toBe(true)
    expect(w.get('.ck-case-card__cta').attributes('aria-hidden')).toBe('true')
  })

  it('compact sans image : motif d’attente, niveau de titre configurable', () => {
    const w = mount(CkCaseCard, { props: { title: 'Nom', href: '/x', summary: 'Une ligne', headingLevel: 2 } })
    expect(w.find('h2').exists()).toBe(true)
    expect(w.find('.ck-case-card__empty').exists()).toBe(true)
    expect(w.find('.ck-browser-frame').exists()).toBe(false)
  })

  it('placeholder : sans lien ni image', () => {
    const w = mount(CkCaseCard, { props: { variant: 'placeholder', title: 'Prochaine réalisation' } })
    expect(w.find('a').exists()).toBe(false)
    expect(w.find('.ck-case-card__media').exists()).toBe(false)
  })
})
