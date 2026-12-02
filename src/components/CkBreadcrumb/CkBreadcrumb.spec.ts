import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkBreadcrumb from './CkBreadcrumb.vue'
import CkFaqItem from '../CkFaqItem/CkFaqItem.vue'
import CkHeader from '../CkHeader/CkHeader.vue'

describe('Navigation et contenu', () => {
  it('CkBreadcrumb : liens puis page courante sans lien', () => {
    const w = mount(CkBreadcrumb, { props: { items: [{ label: 'Accueil', href: '/' }, { label: 'Nos cookies', href: '/cookies' }, { label: 'Le Classique' }] } })
    expect(w.findAll('a')).toHaveLength(2)
    expect(w.find('[aria-current="page"]').text()).toBe('Le Classique')
  })

  it('CkFaqItem : réponse présente dans le HTML même fermée', () => {
    const w = mount(CkFaqItem, { props: { question: 'Jusqu’à quand réserver ?', answer: 'La veille, 20h.' } })
    expect(w.find('details').attributes('open')).toBeUndefined()
    expect(w.text()).toContain('La veille, 20h.')
  })

  it('CkHeader : menu mobile et page courante', async () => {
    const links = [{ label: 'Nos cookies', href: '/cookies' }, { label: 'FAQ', href: '/faq' }]
    const w = mount(CkHeader, { props: { links, current: '/faq' }, attachTo: document.body })
    const toggle = w.find('[aria-controls]')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(w.find('.ck-header__nav [aria-current="page"]').text()).toBe('FAQ')
    w.unmount()
  })
})
