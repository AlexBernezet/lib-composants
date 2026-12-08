import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkProse from './CkProse.vue'

describe('CkProse', () => {
  it('rend le HTML fourni', () => {
    const w = mount(CkProse, { props: { html: '<h2>Le besoin</h2><p>Un <strong>site</strong> rapide.</p>' } })
    expect(w.get('h2').text()).toBe('Le besoin')
    expect(w.get('strong').text()).toBe('site')
    expect(w.element.tagName).toBe('DIV')
  })

  it('accepte un slot et un autre élément racine', () => {
    const w = mount(CkProse, { props: { as: 'article' }, slots: { default: '<p>Texte</p>' } })
    expect(w.element.tagName).toBe('ARTICLE')
    expect(w.get('p').text()).toBe('Texte')
  })
})
