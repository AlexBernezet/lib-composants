import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkQuote from './CkQuote.vue'

describe('CkQuote', () => {
  it('utilise figure / blockquote / figcaption', () => {
    const w = mount(CkQuote, { props: { quote: 'Un site simple, rapide et à vous.', author: 'Alex' } })
    expect(w.get('figure blockquote').text()).toBe('Un site simple, rapide et à vous.')
    expect(w.get('figcaption').text()).toBe('— Alex')
    expect(w.classes()).toContain('ck-quote--center')
  })

  it('sans auteur, pas de figcaption', () => {
    expect(mount(CkQuote, { props: { quote: 'Q', align: 'start' } }).find('figcaption').exists()).toBe(false)
  })
})
