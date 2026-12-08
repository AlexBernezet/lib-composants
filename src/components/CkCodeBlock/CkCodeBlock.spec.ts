import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkCodeBlock from './CkCodeBlock.vue'
import { tokenize } from '../../utils/highlight'

const code = `// créneaux\nexport function dispo(jour: Date) {\n  return fournees.filter(f => f.places > 0)\n}\nawait api.commander({ creneau: 'samedi 10h30' })`

describe('tokenize', () => {
  it('restitue le code à l’identique', () => {
    for (const lang of ['ts', 'js', 'vue', 'php', 'html', 'css'] as const) {
      expect(tokenize(code, lang).map((t) => t.text).join('')).toBe(code)
    }
  })

  it('reconnaît mots-clés, chaînes, nombres et commentaires', () => {
    const tokens = tokenize(code, 'ts')
    const of = (type: string) => tokens.filter((t) => t.type === type).map((t) => t.text.trim())
    expect(of('comment')).toEqual(['// créneaux'])
    expect(of('keyword')).toEqual(expect.arrayContaining(['export', 'function', 'return', 'await']))
    expect(of('string')).toContain("'samedi 10h30'")
    expect(of('number')).toContain('0')
    expect(of('keyword')).not.toContain('fournees')
  })

  it('gère les balises et commentaires HTML', () => {
    const tokens = tokenize('<!-- note --><p class="a">ok</p>', 'html')
    expect(tokens[0]).toEqual({ type: 'comment', text: '<!-- note -->' })
    expect(tokens.some((t) => t.type === 'tag' && t.text === '<p')).toBe(true)
  })
})

describe('CkCodeBlock', () => {
  it('affiche le code, le nom de fichier et les onglets décoratifs', () => {
    const w = mount(CkCodeBlock, { props: { code, filename: 'creneaux.ts', showTabs: true } })
    expect(w.get('pre').text()).toContain('fournees.filter')
    expect(w.get('figcaption').text()).toBe('// creneaux.ts')
    expect(w.get('.ck-code-block__tabs').attributes('aria-hidden')).toBe('true')
    expect(w.get('figure').attributes('aria-label')).toBe('Extrait de code : creneaux.ts')
    expect(w.findAll('.ck-code-block__keyword').length).toBeGreaterThan(0)
  })

  it('n’injecte pas de HTML', () => {
    const w = mount(CkCodeBlock, { props: { code: '<img src=x onerror=alert(1)>', language: 'html' } })
    expect(w.find('img').exists()).toBe(false)
  })
})
