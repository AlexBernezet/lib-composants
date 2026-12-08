<script setup lang="ts">
import { computed } from 'vue'

/** Aperçu d'un résultat de moteur de recherche (titre, adresse, description), sans imiter le logo ni la police. */
export interface CkSerpPreviewProps {
  title: string
  description: string
  /** Adresse complète de la page (affichée en fil d'Ariane). */
  url: string
  /** Utilisés quand title / description sont vides (ex. titre de l'étude de cas). */
  fallbackTitle?: string
  fallbackDescription?: string
  /** Intitulé de l'encart. */
  label?: string
  titleMax?: number
  descriptionMax?: number
}

const props = withDefaults(defineProps<CkSerpPreviewProps>(), {
  label: 'Aperçu dans les résultats de recherche',
  titleMax: 60,
  descriptionMax: 160,
})

/** Coupe à `max` caractères au dernier espace, avec « … ». */
function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  const space = cut.lastIndexOf(' ')
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.–-]+$/, '')}…`
}

function breadcrumb(url: string): string {
  try {
    const u = new URL(url)
    const parts = u.pathname.split('/').filter(Boolean).map(decodeURIComponent)
    return [u.host.replace(/^www\./, ''), ...parts].join(' › ')
  } catch {
    return url
  }
}

const shownTitle = computed(() => truncate(props.title.trim() || props.fallbackTitle || '', props.titleMax))
const shownDescription = computed(() =>
  truncate(props.description.trim() || props.fallbackDescription || '', props.descriptionMax),
)
const shownUrl = computed(() => breadcrumb(props.url))
</script>

<template>
  <section class="ck-serp-preview" :aria-label="label">
    <p class="ck-serp-preview__label" aria-hidden="true">{{ label }}</p>
    <p class="ck-serp-preview__url">{{ shownUrl }}</p>
    <p class="ck-serp-preview__title">{{ shownTitle }}</p>
    <p class="ck-serp-preview__description">{{ shownDescription }}</p>
  </section>
</template>

<style>
.ck-serp-preview {
  display: grid;
  gap: var(--ck-space-1);
  padding: var(--ck-space-5);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  font-family: var(--ck-font-sans);
  overflow-wrap: anywhere;
}
.ck-serp-preview p { margin: 0; }
.ck-serp-preview__label { margin-bottom: var(--ck-space-2) !important; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-semibold); }
.ck-serp-preview__url { color: var(--ck-color-serp-url); font-size: var(--ck-font-size-sm); }
.ck-serp-preview__title { color: var(--ck-color-serp-title); font-size: 1.25rem; line-height: var(--ck-line-height-snug); }
.ck-serp-preview__description { color: var(--ck-color-serp-text); font-size: var(--ck-font-size-sm); line-height: var(--ck-line-height-normal); }
@media (min-width: 768px) {
  .ck-serp-preview__description { font-size: var(--ck-font-size-md); }
}
</style>
