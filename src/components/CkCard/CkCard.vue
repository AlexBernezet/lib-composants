<script setup lang="ts">
export interface CkCardProps {
  /** Balise HTML racine (article, section, li…). */
  as?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  elevated?: boolean
  /** Ajoute un effet de survol (carte cliquable). */
  interactive?: boolean
  /** Fond sable, sans bordure (encarts, ex. adresse de retrait). */
  sunken?: boolean
}

withDefaults(defineProps<CkCardProps>(), {
  as: 'div',
  padding: 'md',
})

defineSlots<{
  media?: () => unknown
  header?: () => unknown
  default?: () => unknown
  footer?: () => unknown
}>()
</script>

<template>
  <component
    :is="as"
    class="ck-card"
    :class="[`ck-card--pad-${padding}`, { 'ck-card--elevated': elevated, 'ck-card--interactive': interactive, 'ck-card--sunken': sunken }]"
  >
    <div v-if="$slots.media" class="ck-card__media"><slot name="media" /></div>
    <header v-if="$slots.header" class="ck-card__header"><slot name="header" /></header>
    <div v-if="$slots.default" class="ck-card__body"><slot /></div>
    <footer v-if="$slots.footer" class="ck-card__footer"><slot name="footer" /></footer>
  </component>
</template>

<style>
.ck-card {
  --_pad: var(--ck-space-5);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--ck-color-surface);
  border: 1px solid var(--ck-color-border-subtle);
  border-radius: var(--ck-radius-xl);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
  transition: box-shadow var(--ck-duration-normal) var(--ck-easing), transform var(--ck-duration-normal) var(--ck-easing);
}
.ck-card--pad-none { --_pad: 0; }
.ck-card--pad-sm { --_pad: var(--ck-space-3); }
.ck-card--pad-lg { --_pad: var(--ck-space-6); }
.ck-card--sunken { background: var(--ck-color-surface-sunken); border-color: transparent; }
.ck-card--elevated { border-color: transparent; box-shadow: var(--ck-shadow-md); }
.ck-card--interactive:hover { box-shadow: var(--ck-shadow-lg); transform: translateY(-2px); }
.ck-card__media > :is(img, picture, video) { display: block; width: 100%; height: auto; }
.ck-card__header,
.ck-card__body,
.ck-card__footer { padding: var(--_pad); }
.ck-card__header + .ck-card__body,
.ck-card__body + .ck-card__footer,
.ck-card__header + .ck-card__footer { padding-top: 0; }
.ck-card__body { flex: 1; }
</style>
