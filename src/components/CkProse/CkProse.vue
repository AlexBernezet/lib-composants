<script setup lang="ts">
/**
 * Habille du texte riche (HTML de l'éditeur de l'admin, Markdown rendu…).
 * `html` doit être déjà nettoyé côté serveur : il est injecté tel quel.
 */
export interface CkProseProps {
  html?: string
  /** Élément racine (div par défaut, article pour un billet complet). */
  as?: 'div' | 'article' | 'section'
}

withDefaults(defineProps<CkProseProps>(), { as: 'div' })
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <component :is="as" v-if="html !== undefined" class="ck-prose" v-html="html" />
  <component :is="as" v-else class="ck-prose"><slot /></component>
</template>

<style>
.ck-prose {
  max-width: 72ch;
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
  font-size: 1.0625rem;
  line-height: 1.65;
  overflow-wrap: break-word;
}
.ck-prose > :first-child { margin-top: 0; }
.ck-prose > :last-child { margin-bottom: 0; }
.ck-prose :where(p, ul, ol, blockquote) { margin: 0 0 1.1em; }
.ck-prose :where(h2, h3) {
  margin: 1.8em 0 0.6em;
  font-family: var(--ck-font-display);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
  line-height: var(--ck-line-height-snug);
}
.ck-prose :where(h2) { font-size: clamp(1.5rem, 1.3rem + 0.8vw, 1.875rem); }
.ck-prose :where(h3) { font-size: var(--ck-font-size-xl); }
.ck-prose :where(strong) { font-weight: var(--ck-font-weight-semibold); }
.ck-prose :where(a) { color: var(--ck-color-link); text-decoration: underline; text-underline-offset: 0.15em; }
.ck-prose :where(a):hover { text-decoration-thickness: 2px; }
.ck-prose :where(a):focus-visible { outline: 2px solid var(--ck-color-focus); outline-offset: 2px; border-radius: 2px; }
.ck-prose :where(ul, ol) { padding-left: 1.4em; }
.ck-prose :where(li) { margin-bottom: 0.35em; }
.ck-prose :where(li)::marker { color: var(--ck-color-caramel-600); }
.ck-prose :where(blockquote) {
  padding-left: var(--ck-space-4);
  border-left: 3px solid var(--ck-color-accent);
  color: var(--ck-color-text-muted);
  font-style: italic;
}
.ck-prose :where(code) {
  padding: 0.1em 0.35em;
  border-radius: 6px;
  background: var(--ck-color-sand-200);
  font-family: var(--ck-font-mono);
  font-size: 0.88em;
}
.ck-prose :where(img) { max-width: 100%; height: auto; border-radius: var(--ck-radius-md); }
</style>
