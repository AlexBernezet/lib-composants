import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkSerpPreview from './CkSerpPreview.vue'

describe('CkSerpPreview', () => {
  it('affiche l’adresse en fil d’Ariane', () => {
    const w = mount(CkSerpPreview, {
      props: { title: 'Titre', description: 'Desc', url: 'https://www.exemple.fr/realisations/mon-projet' },
    })
    expect(w.get('.ck-serp-preview__url').text()).toBe('exemple.fr › realisations › mon-projet')
  })

  it('coupe le titre à 60 et la description à 160 caractères avec « … »', () => {
    const long = 'mot '.repeat(60)
    const w = mount(CkSerpPreview, { props: { title: long, description: long, url: 'https://a.fr' } })
    const title = w.get('.ck-serp-preview__title').text()
    const desc = w.get('.ck-serp-preview__description').text()
    expect(title.length).toBeLessThanOrEqual(60)
    expect(title.endsWith('…')).toBe(true)
    expect(desc.length).toBeLessThanOrEqual(160)
    expect(desc.endsWith('…')).toBe(true)
  })

  it('reprend les valeurs de repli quand les champs sont vides', () => {
    const w = mount(CkSerpPreview, {
      props: { title: '  ', description: '', url: 'pas une url', fallbackTitle: 'Repli', fallbackDescription: 'Résumé' },
    })
    expect(w.get('.ck-serp-preview__title').text()).toBe('Repli')
    expect(w.get('.ck-serp-preview__description').text()).toBe('Résumé')
    expect(w.get('.ck-serp-preview__url').text()).toBe('pas une url')
  })
})
