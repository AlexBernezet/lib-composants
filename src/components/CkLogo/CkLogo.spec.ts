import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkLogo from './CkLogo.vue'

describe('CkLogo', () => {
  it('mascotte par défaut', () => {
    const w = mount(CkLogo)
    expect(w.find('img.ck-logo__mark').exists()).toBe(true)
    expect(w.text()).toBe('Alexander Pâtisserie')
  })

  it('marque chevrons intégrée', () => {
    const w = mount(CkLogo, { props: { mark: 'code', name: 'Mon nom', href: '/' } })
    expect(w.find('img').exists()).toBe(false)
    expect(w.get('svg.ck-logo__mark--code').attributes('aria-hidden')).toBe('true')
    expect(w.get('a').text()).toBe('Mon nom')
  })

  it('src reste prioritaire', () => {
    const w = mount(CkLogo, { props: { mark: 'code', src: '/logo.svg' } })
    expect(w.get('img').attributes('src')).toBe('/logo.svg')
  })
})
