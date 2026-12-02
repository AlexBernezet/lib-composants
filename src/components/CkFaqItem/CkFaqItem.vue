<script setup lang="ts">
import CkIcon from '../CkIcon/CkIcon.vue'

/**
 * Question de FAQ en <details>/<summary> natif : la réponse est dans le HTML même fermée
 * (lisible par les moteurs), ouverture au clavier sans script.
 */
export interface CkFaqItemProps {
  question: string
  /** Réponse en texte simple ; ou contenu riche dans le slot par défaut. */
  answer?: string
  open?: boolean
}

defineProps<CkFaqItemProps>()
</script>

<template>
  <details class="ck-faq" :open="open">
    <summary class="ck-faq__question">
      <span>{{ question }}</span>
      <CkIcon name="chevron-down" class="ck-faq__chevron" size="1.25rem" />
    </summary>
    <div class="ck-faq__answer">
      <slot>{{ answer }}</slot>
    </div>
  </details>
</template>

<style>
.ck-faq { border-bottom: 1px solid var(--ck-color-border); font-family: var(--ck-font-sans); }
.ck-faq__question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ck-space-4);
  padding: var(--ck-space-4) 0;
  color: var(--ck-color-text);
  font-size: var(--ck-font-size-md);
  font-weight: var(--ck-font-weight-semibold);
  list-style: none;
  cursor: pointer;
}
.ck-faq__question::-webkit-details-marker { display: none; }
.ck-faq__question:focus-visible { outline: 2px solid var(--ck-color-focus); outline-offset: 2px; border-radius: var(--ck-radius-sm); }
.ck-faq__chevron { flex: none; color: var(--ck-color-text-muted); transition: transform var(--ck-duration-normal) var(--ck-easing); }
.ck-faq[open] .ck-faq__chevron { transform: rotate(180deg); }
.ck-faq__answer { padding-bottom: var(--ck-space-4); color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); line-height: var(--ck-line-height-normal); }
.ck-faq__answer > :first-child { margin-top: 0; }
.ck-faq__answer > :last-child { margin-bottom: 0; }
</style>
