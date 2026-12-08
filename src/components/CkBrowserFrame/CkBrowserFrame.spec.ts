import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkBrowserFrame from './CkBrowserFrame.vue'

describe('CkBrowserFrame', () => {
  it('affiche l’image en lazy, l’adresse et le ratio par défaut', () => {
    const w = mount(CkBrowserFrame, { props: { src: '/capture.webp', alt: 'Accueil du site', url: 'monsite.fr' } })
    const img = w.get('img')
    expect(img.attributes('alt')).toBe('Accueil du site')
    expect(img.attributes('loading')).toBe('lazy')
    expect(w.get('.ck-browser-frame__url').text()).toBe('monsite.fr')
    expect(w.get('.ck-browser-frame__bar').attributes('aria-hidden')).toBe('true')
    expect(w.get('.ck-browser-frame__screen').attributes('style')).toContain('16/10')
  })

  it('variante téléphone : pas de barre d’adresse, ratio vertical', () => {
    const w = mount(CkBrowserFrame, { props: { src: '/m.webp', alt: '', url: 'monsite.fr', device: 'phone' } })
    expect(w.find('.ck-browser-frame__url').exists()).toBe(false)
    expect(w.get('.ck-browser-frame__screen').attributes('style')).toContain('9/19.5')
  })
})
