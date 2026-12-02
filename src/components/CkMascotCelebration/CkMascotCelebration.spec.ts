import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import CkMascotCelebration from './CkMascotCelebration.vue'

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: reduce && query.includes('reduce'), media: query }))
}

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('CkMascotCelebration', () => {
  it('rend un SVG décoratif à la taille demandée', () => {
    mockReducedMotion(false)
    const w = mount(CkMascotCelebration, { props: { size: 96, play: false } })
    expect(w.attributes('style')).toContain('width: 96px')
    expect(w.find('svg').attributes('aria-hidden')).toBe('true')
    expect(w.find('.ck-mc__badge').exists()).toBe(true)
  })

  it('joue l’animation puis émet done après 1,8 s', async () => {
    mockReducedMotion(false)
    vi.useFakeTimers()
    const w = mount(CkMascotCelebration)
    await w.vm.$nextTick()
    expect(w.classes()).toContain('is-playing')
    vi.advanceTimersByTime(1799)
    expect(w.emitted('done')).toBeUndefined()
    vi.advanceTimersByTime(1)
    expect(w.emitted('done')).toHaveLength(1)
  })

  it('affiche la pose finale directement quand play=false', async () => {
    mockReducedMotion(false)
    const w = mount(CkMascotCelebration, { props: { play: false } })
    await w.vm.$nextTick()
    expect(w.classes()).not.toContain('is-playing')
    expect(w.emitted('done')).toHaveLength(1)
  })

  it('n’anime pas quand les mouvements sont réduits', async () => {
    mockReducedMotion(true)
    const w = mount(CkMascotCelebration, { props: { loopIdle: true } })
    await w.vm.$nextTick()
    expect(w.classes()).not.toContain('is-playing')
    expect(w.emitted('done')).toHaveLength(1)
  })

  it('rejoue sur demande', () => {
    mockReducedMotion(false)
    vi.useFakeTimers()
    const w = mount(CkMascotCelebration)
    vi.advanceTimersByTime(1800)
    ;(w.vm as unknown as { replay: () => void }).replay()
    vi.advanceTimersByTime(1800)
    expect(w.emitted('done')).toHaveLength(2)
  })
  it('variante box : dessine la boîte et dure 3,4 s', async () => {
    mockReducedMotion(false)
    vi.useFakeTimers()
    const w = mount(CkMascotCelebration, { props: { variant: 'box' } })
    await w.vm.$nextTick()
    expect(w.classes()).toContain('ck-mascot-celebration--box')
    expect(w.findAll('.ck-mc__flap')).toHaveLength(2)
    expect(w.find('.ck-mc__crumbs').exists()).toBe(false)
    vi.advanceTimersByTime(3399)
    expect(w.emitted('done')).toBeUndefined()
    vi.advanceTimersByTime(1)
    expect(w.emitted('done')).toHaveLength(1)
  })

  it('variante fold : carton, rabats, et dure 3,2 s', async () => {
    mockReducedMotion(false)
    vi.useFakeTimers()
    const w = mount(CkMascotCelebration, { props: { variant: 'fold' } })
    await w.vm.$nextTick()
    expect(w.find('.ck-mc__fold-back').exists()).toBe(true)
    expect(w.find('.ck-mc__fold-front').exists()).toBe(true)
    expect(w.findAll('.ck-mc__flap')).toHaveLength(2)
    vi.advanceTimersByTime(3199)
    expect(w.emitted('done')).toBeUndefined()
    vi.advanceTimersByTime(1)
    expect(w.emitted('done')).toHaveLength(1)
  })

  it('variante thanks : bulle avec le message, saut de base', () => {
    mockReducedMotion(false)
    const w = mount(CkMascotCelebration, { props: { variant: 'thanks', play: false } })
    expect(w.find('.ck-mc__bubble-text').text()).toBe('Merci !')
    expect(w.find('.ck-mc__crumbs').exists()).toBe(true)
    const custom = mount(CkMascotCelebration, { props: { variant: 'thanks', message: 'Merci Marie !', play: false } })
    expect(custom.find('.ck-mc__bubble-text').text()).toBe('Merci Marie !')
  })
})
