import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import CkRichTextEditor from './CkRichTextEditor.vue'

async function setup(props: Record<string, unknown> = {}) {
  const w = mount(CkRichTextEditor, {
    attachTo: document.body,
    props: { label: 'Ce que j’ai fait', hint: 'Restez concis', modelValue: '<p>Bonjour</p>', ...props },
  })
  await flushPromises()
  return w
}

describe('CkRichTextEditor', () => {
  it('barre d’outils accessible et zone de saisie étiquetée', async () => {
    const w = await setup()
    const toolbar = w.get('[role="toolbar"]')
    const buttons = toolbar.findAll('button')
    expect(buttons.map((b) => b.attributes('aria-label'))).toEqual(['Gras', 'Italique', 'Intertitre', 'Liste à puces', 'Lien'])
    expect(buttons.every((b) => b.attributes('aria-pressed') === 'false')).toBe(true)
    expect(buttons.filter((b) => b.attributes('tabindex') === '0')).toHaveLength(1)
    const box = w.get('[role="textbox"]')
    expect(box.attributes('aria-multiline')).toBe('true')
    expect(w.get(`[id="${box.attributes('aria-labelledby')}"]`).text()).toBe('Ce que j’ai fait')
    expect(w.get(`[id="${box.attributes('aria-describedby')}"]`).text()).toBe('Restez concis')
    expect(box.text()).toBe('Bonjour')
    w.unmount()
  })

  it('applique le gras et émet le HTML', async () => {
    const w = await setup()
    const vm = w.vm as unknown as { $: { setupState: { editor: { commands: { selectAll: () => void } } } } }
    vm.$.setupState.editor.commands.selectAll()
    await w.get('[aria-label="Gras"]').trigger('click')
    await flushPromises()
    const emitted = w.emitted('update:modelValue')!
    expect(emitted.at(-1)![0]).toBe('<p><strong>Bonjour</strong></p>')
    expect(w.get('[aria-label="Gras"]').attributes('aria-pressed')).toBe('true')
    w.unmount()
  })

  it('n’accepte que les blocs autorisés et émet une chaîne vide quand tout est effacé', async () => {
    const w = await setup({ modelValue: '<h2>Titre</h2><blockquote><p>Cit.</p></blockquote>' })
    expect(w.find('.ck-rte__content h2').exists()).toBe(false)
    expect(w.find('.ck-rte__content blockquote').exists()).toBe(false)
    await w.setProps({ modelValue: '' })
    await flushPromises()
    expect(w.get('.ck-rte__content').text()).toBe('')
    w.unmount()
  })
})
