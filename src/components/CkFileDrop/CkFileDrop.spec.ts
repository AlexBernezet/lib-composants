import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkFileDrop from './CkFileDrop.vue'

const file = (name: string, type: string, size = 10) => new File([new Uint8Array(size)], name, { type })

function pick(input: HTMLInputElement, f: File) {
  Object.defineProperty(input, 'files', { value: [f], configurable: true })
  input.dispatchEvent(new Event('change'))
}

describe('CkFileDrop', () => {
  it('vrai input file relié au libellé, indication générée', () => {
    const w = mount(CkFileDrop, { props: { label: 'Capture principale', maxSizeMb: 5 } })
    const input = w.get('input[type="file"]')
    expect(input.attributes('accept')).toBe('image/png,image/jpeg,image/webp')
    expect(w.get(`[id="${input.attributes('aria-labelledby')}"]`).text()).toBe('Capture principale')
    expect(w.get(`[id="${input.attributes('aria-describedby')}"]`).text()).toBe('PNG, JPG ou WEBP · 5 Mo max.')
    expect(w.get('label').attributes('for')).toBe(input.attributes('id'))
  })

  it('émet le fichier valide', async () => {
    const w = mount(CkFileDrop, { props: { 'onUpdate:modelValue': (v: File | string | null) => w.setProps({ modelValue: v }) } })
    const f = file('a.png', 'image/png')
    pick(w.get('input').element as HTMLInputElement, f)
    await w.vm.$nextTick()
    expect(w.props('modelValue')).toBe(f)
    expect(w.findAll('.ck-file-drop__action').map((b) => b.text())).toEqual(['Remplacer', 'Retirer'])
  })

  it('refuse un format ou une taille hors limites', async () => {
    const w = mount(CkFileDrop, { props: { maxSizeMb: 1 } })
    pick(w.get('input').element as HTMLInputElement, file('a.gif', 'image/gif'))
    await w.vm.$nextTick()
    expect(w.emitted('error')![0]![0]).toContain('Format non accepté')
    expect(w.emitted('update:modelValue')).toBeUndefined()
    pick(w.get('input').element as HTMLInputElement, file('b.png', 'image/png', 2 * 1024 * 1024))
    await w.vm.$nextTick()
    expect(w.get('[role="alert"]').text()).toContain('trop lourd')
  })

  it('état rempli avec une URL existante, puis retrait', async () => {
    const w = mount(CkFileDrop, {
      props: { modelValue: '/capture.webp', previewAlt: 'Capture', 'onUpdate:modelValue': (v: File | string | null) => w.setProps({ modelValue: v }) },
    })
    expect(w.get('img').attributes('src')).toBe('/capture.webp')
    await w.findAll('.ck-file-drop__action')[1]!.trigger('click')
    expect(w.props('modelValue')).toBeNull()
    expect(w.find('img').exists()).toBe(false)
  })
})
