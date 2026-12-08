<script setup lang="ts">
/** Citation mise en avant (phrase signature). */
export interface CkQuoteProps {
  quote: string
  author?: string
  align?: 'center' | 'start'
}

withDefaults(defineProps<CkQuoteProps>(), { align: 'center' })
</script>

<template>
  <figure class="ck-quote" :class="`ck-quote--${align}`">
    <blockquote class="ck-quote__text"><p>{{ quote }}</p></blockquote>
    <figcaption v-if="author" class="ck-quote__author"><span aria-hidden="true">— </span>{{ author }}</figcaption>
  </figure>
</template>

<style>
.ck-quote { display: grid; gap: var(--ck-space-4); margin: 0; color: var(--ck-color-text); }
.ck-quote--center { justify-items: center; text-align: center; }
.ck-quote__text { margin: 0; max-width: 46rem; }
.ck-quote__text p {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: clamp(1.5rem, 1.2rem + 1.25vw, 2.125rem);
  font-weight: var(--ck-font-weight-medium);
  letter-spacing: -0.01em;
  line-height: var(--ck-line-height-snug);
  text-wrap: balance;
}
.ck-quote__author { color: var(--ck-color-text-muted); font-family: var(--ck-font-sans); font-size: var(--ck-font-size-md); }
</style>
