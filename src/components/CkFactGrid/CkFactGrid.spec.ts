import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkFactGrid from './CkFactGrid.vue'

describe('CkFactGrid', () => {
  it('rend une liste de définitions, valeurs mono et liens externes', () => {
    const w = mount(CkFactGrid, {
      props: {
        items: [
          { label: 'Type', value: 'Sur mesure' },
          { label: 'Stack', value: 'vue · typescript', mono: true },
          { label: 'En ligne', value: 'exemple.fr', href: 'https://exemple.fr' },
        ],
      },
    })
    expect(w.findAll('dt').map((d) => d.text())).toEqual(['Type', 'Stack', 'En ligne'])
    expect(w.findAll('dd')[1]!.classes()).toContain('ck-fact-grid__value--mono')
    const a = w.get('a')
    expect(a.attributes('target')).toBe('_blank')
    expect(a.attributes('rel')).toBe('noopener')
    expect(a.text()).toContain('(nouvel onglet)')
  })

  it('lien interne : même onglet', () => {
    const w = mount(CkFactGrid, { props: { items: [{ label: 'Page', value: 'Contact', href: '/contact' }] } })
    expect(w.get('a').attributes('target')).toBeUndefined()
  })
})
