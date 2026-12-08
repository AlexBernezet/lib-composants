<script setup lang="ts">
import { computed } from 'vue'
import { tokenize, type CodeLanguage } from '../../utils/highlight'

/** Extrait de code sur fond sombre (thème « four éteint »). Un seul visuel sombre par page. */
export interface CkCodeBlockProps {
  code: string
  language?: CodeLanguage
  /** Nom du fichier, affiché en commentaire au-dessus du code. */
  filename?: string
  /** Barre décorative de trois onglets (le premier caramel). */
  showTabs?: boolean
  /** Libellé accessible du bloc (par défaut : « Extrait de code » + nom du fichier). */
  label?: string
}

const props = withDefaults(defineProps<CkCodeBlockProps>(), { language: 'ts' })

const tokens = computed(() => tokenize(props.code.replace(/\n+$/, ''), props.language))
const commentMarks = computed(() => {
  if (props.language === 'html') return ['<!-- ', ' -->']
  if (props.language === 'css') return ['/* ', ' */']
  return ['// ', '']
})
const ariaLabel = computed(() => props.label ?? (props.filename ? `Extrait de code : ${props.filename}` : 'Extrait de code'))
</script>

<template>
  <figure class="ck-code-block" :aria-label="ariaLabel">
    <div v-if="showTabs" class="ck-code-block__tabs" aria-hidden="true">
      <span class="ck-code-block__tab ck-code-block__tab--active" />
      <span class="ck-code-block__tab" />
      <span class="ck-code-block__tab" />
    </div>
    <figcaption v-if="filename" class="ck-code-block__filename">
      <span aria-hidden="true">{{ commentMarks[0] }}</span>{{ filename }}<span aria-hidden="true">{{ commentMarks[1] }}</span>
    </figcaption>
    <pre class="ck-code-block__pre"><code :class="`language-${language}`"><span
      v-for="(token, i) in tokens"
      :key="i"
      :class="token.type === 'text' ? undefined : `ck-code-block__${token.type}`"
    >{{ token.text }}</span></code></pre>
  </figure>
</template>

<style>
.ck-code-block {
  margin: 0;
  padding: var(--ck-space-5);
  border-radius: var(--ck-radius-2xl);
  background: var(--ck-color-oven-bg);
  color: var(--ck-color-oven-text);
  font-family: var(--ck-font-mono);
  font-size: var(--ck-font-size-sm);
  line-height: 1.75;
  min-width: 0;
}
.ck-code-block__tabs { display: flex; gap: var(--ck-space-2); margin-bottom: var(--ck-space-4); }
.ck-code-block__tab { flex: 1; height: 8px; border-radius: var(--ck-radius-full); background: var(--ck-color-oven-tab); }
.ck-code-block__tab--active { flex: 0.6; background: var(--ck-color-oven-keyword); }
.ck-code-block__filename { color: var(--ck-color-oven-comment); }
.ck-code-block__pre {
  margin: 0;
  font: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
}
.ck-code-block__pre code { font: inherit; }
.ck-code-block__keyword,
.ck-code-block__tag { color: var(--ck-color-oven-keyword); }
.ck-code-block__string,
.ck-code-block__number { color: var(--ck-color-oven-string); }
.ck-code-block__comment { color: var(--ck-color-oven-comment); }

@media (min-width: 768px) {
  .ck-code-block { padding: var(--ck-space-5) var(--ck-space-5) var(--ck-space-6); }
}
</style>
