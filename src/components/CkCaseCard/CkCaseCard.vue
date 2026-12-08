<script setup lang="ts">
import { computed } from 'vue'
import CkBadge from '../CkBadge/CkBadge.vue'
import CkBrowserFrame from '../CkBrowserFrame/CkBrowserFrame.vue'

/** Carte de réalisation : projet phare, petite carte ou emplacement de la prochaine réalisation. */
export interface CkCaseCardProps {
  title: string
  /** Lien de l'étude de cas : toute la carte est cliquable (un seul lien). Facultatif pour `placeholder`. */
  href?: string
  summary?: string
  /** Pastille au-dessus du titre (ex. « Projet phare · e-commerce »). */
  tag?: string
  /** Technologies, affichées en DM Mono séparées par « · ». */
  stack?: string[]
  imageSrc?: string
  imageAlt?: string
  /** Adresse affichée dans la barre du cadre de navigateur (variante featured). */
  url?: string
  variant?: 'featured' | 'compact' | 'placeholder'
  /** Libellé d'appel en bas de la carte featured. */
  ctaLabel?: string
  /** Niveau du titre (h2–h4). */
  headingLevel?: 2 | 3 | 4
}

const props = withDefaults(defineProps<CkCaseCardProps>(), {
  variant: 'compact',
  ctaLabel: 'Lire l’étude de cas',
  headingLevel: 3,
  stack: () => [],
})

const heading = computed(() => `h${props.headingLevel}`)
const linked = computed(() => !!props.href)
</script>

<template>
  <article class="ck-case-card" :class="[`ck-case-card--${variant}`, { 'ck-case-card--linked': linked }]">
    <div class="ck-case-card__inner">
      <div v-if="variant !== 'placeholder'" class="ck-case-card__media">
        <CkBrowserFrame
          v-if="variant === 'featured'"
          :src="imageSrc ?? ''"
          :alt="imageAlt ?? ''"
          :url="url"
        >
          <template v-if="!imageSrc" #default><span class="ck-case-card__empty" /></template>
        </CkBrowserFrame>
        <div v-else class="ck-case-card__shot">
          <img v-if="imageSrc" :src="imageSrc" :alt="imageAlt ?? ''" loading="lazy" decoding="async" />
          <span v-else class="ck-case-card__empty" />
        </div>
      </div>
      <div class="ck-case-card__body">
        <CkBadge v-if="tag && variant !== 'placeholder'" tone="brand" class="ck-case-card__tag">{{ tag }}</CkBadge>
        <component :is="heading" class="ck-case-card__title">
          <a v-if="href" :href="href" class="ck-case-card__link">{{ title }}</a>
          <template v-else>{{ title }}</template>
        </component>
        <p v-if="summary" class="ck-case-card__summary">{{ summary }}</p>
        <p v-if="stack.length && variant !== 'placeholder'" class="ck-case-card__stack">{{ stack.join(' · ') }}</p>
        <span v-if="variant === 'featured' && href" class="ck-case-card__cta" aria-hidden="true">{{ ctaLabel }} →</span>
      </div>
    </div>
  </article>
</template>

<style>
.ck-case-card {
  position: relative;
  display: grid;
  container-type: inline-size;
  border-radius: var(--ck-radius-xl);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-case-card p { margin: 0; }
.ck-case-card__inner { display: grid; gap: var(--ck-space-4); height: 100%; box-sizing: border-box; }
.ck-case-card__body { display: flex; flex-direction: column; align-items: flex-start; gap: var(--ck-space-2); min-width: 0; }
.ck-case-card__title {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
  line-height: var(--ck-line-height-snug);
}
.ck-case-card__link { color: inherit; text-decoration: none; }
/* Un seul lien, étendu à toute la carte. */
.ck-case-card__link::after { content: ''; position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
.ck-case-card__link:focus-visible { outline: none; }
.ck-case-card--linked:has(.ck-case-card__link:focus-visible) { outline: 2px solid var(--ck-color-focus); outline-offset: 3px; }
.ck-case-card--linked:hover .ck-case-card__title { text-decoration: underline; text-underline-offset: 0.15em; }
.ck-case-card__summary { color: var(--ck-color-text-muted); font-size: var(--ck-font-size-md); line-height: var(--ck-line-height-normal); }
.ck-case-card__stack { color: var(--ck-color-caramel-700); font-family: var(--ck-font-mono); font-size: var(--ck-font-size-sm); }
.ck-case-card__cta { margin-top: var(--ck-space-2); color: var(--ck-color-link); font-weight: var(--ck-font-weight-semibold); text-decoration: underline; text-underline-offset: 0.2em; }
.ck-case-card__shot {
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-lg);
  background: var(--ck-color-sand-100);
}
.ck-case-card__shot img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center; }
.ck-case-card__empty {
  display: block;
  width: 100%;
  height: 100%;
  background: repeating-linear-gradient(135deg, var(--ck-color-sand-100) 0 14px, var(--ck-color-sand-250) 14px 28px);
}

/* compact : carte papier */
.ck-case-card--compact { border: 1px solid var(--ck-color-border); background: var(--ck-color-surface); }
.ck-case-card--compact .ck-case-card__inner { padding: var(--ck-space-4); }

/* featured : fond sable, capture à gauche et texte à droite au-delà de 760px de large */
.ck-case-card--featured { border-radius: var(--ck-radius-2xl); background: var(--ck-color-surface-sunken); }
.ck-case-card--featured .ck-case-card__inner { gap: var(--ck-space-5); padding: var(--ck-space-4); }
.ck-case-card--featured .ck-case-card__title { font-size: clamp(1.625rem, 1.2rem + 1.6vw, 2.25rem); line-height: var(--ck-line-height-tight); }
@container (min-width: 760px) {
  .ck-case-card--featured .ck-case-card__inner { grid-template-columns: 1.15fr 1fr; align-items: center; gap: var(--ck-space-6); padding: var(--ck-space-6); }
  .ck-case-card--featured .ck-case-card__body { gap: var(--ck-space-3); }
  .ck-case-card--featured .ck-case-card__summary { font-size: var(--ck-font-size-lg); }
}

/* placeholder : carte en pointillés pour la prochaine réalisation */
.ck-case-card--placeholder { min-height: 12rem; border: 1.5px dashed var(--ck-color-border-field); background: transparent; }
.ck-case-card--placeholder .ck-case-card__inner { place-content: center; padding: var(--ck-space-5); text-align: center; }
.ck-case-card--placeholder .ck-case-card__body { align-items: center; }
.ck-case-card--placeholder .ck-case-card__title { font-family: var(--ck-font-sans); font-size: var(--ck-font-size-lg); font-weight: var(--ck-font-weight-regular); color: var(--ck-color-text-muted); }
</style>
