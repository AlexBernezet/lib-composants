import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkFlavorCard from './CkFlavorCard.vue'

const base = { name: 'Le Classique', price: { amountCents: 350 }, weight: '≈ 110 g' }

describe('CkFlavorCard', () => {
  it('affiche le prix en euros et passe en sélection quand la quantité > 0', async () => {
    const w = mount(CkFlavorCard, {
      props: { ...base, quantity: 0, 'onUpdate:quantity': (v: number) => w.setProps({ quantity: v }) },
    })
    expect(w.text()).toMatch(/3,50\s€/)
    expect(w.classes()).not.toContain('ck-flavor-card--selected')
    await w.get('button[aria-label^="Ajouter"]').trigger('click')
    expect(w.props('quantity')).toBe(1)
    expect(w.classes()).toContain('ck-flavor-card--selected')
  })

  it('remplace le sélecteur par le message quand la saveur est épuisée', () => {
    const w = mount(CkFlavorCard, { props: { ...base, soldOut: true } })
    expect(w.find('.ck-stepper').exists()).toBe(false)
    expect(w.text()).toContain('Épuisé ce weekend')
    expect(w.text()).toContain('De retour le weekend prochain')
  })
})

describe('CkFlavorCard (mise en page)', () => {
  it('est responsive par défaut et accepte la ligne compacte', () => {
    expect(mount(CkFlavorCard, { props: base }).classes()).toContain('ck-flavor-card--responsive')
    const row = mount(CkFlavorCard, { props: { ...base, layout: 'row', soldOut: true } })
    expect(row.classes()).toContain('ck-flavor-card--row')
    expect(row.find('.ck-flavor-card__sold-inline').text()).toBe('Épuisé ce weekend')
  })
})
