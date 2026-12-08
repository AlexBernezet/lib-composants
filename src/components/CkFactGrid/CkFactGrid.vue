<script setup lang="ts">
export interface FactItem {
  label: string
  value: string
  /** Fait de la valeur un lien (caramel, avec ↗). Les liens http(s) s'ouvrent dans un nouvel onglet. */
  href?: string
  /** Valeur en DM Mono (stack technique, adresse…). */
  mono?: boolean
}

/** Fiche de projet : petites tuiles libellé / valeur (type, durée, stack, lien). */
export interface CkFactGridProps {
  items: FactItem[]
}

defineProps<CkFactGridProps>()

const isExternal = (href: string) => /^https?:\/\//.test(href)
</script>

<template>
  <dl class="ck-fact-grid">
    <div v-for="item in items" :key="item.label" class="ck-fact-grid__item">
      <dt class="ck-fact-grid__label">{{ item.label }}</dt>
      <dd class="ck-fact-grid__value" :class="{ 'ck-fact-grid__value--mono': item.mono }">
        <a
          v-if="item.href"
          :href="item.href"
          class="ck-fact-grid__link ck-focus-ring"
          :target="isExternal(item.href) ? '_blank' : undefined"
          :rel="isExternal(item.href) ? 'noopener' : undefined"
        >{{ item.value }}<span aria-hidden="true"> ↗</span><span v-if="isExternal(item.href)" class="ck-visually-hidden"> (nouvel onglet)</span></a>
        <template v-else>{{ item.value }}</template>
      </dd>
    </div>
  </dl>
</template>

<style>
.ck-fact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
  gap: var(--ck-space-3);
  margin: 0;
  font-family: var(--ck-font-sans);
}
.ck-fact-grid__item {
  display: grid;
  align-content: start;
  gap: var(--ck-space-1);
  padding: var(--ck-space-4);
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
}
.ck-fact-grid__label { color: var(--ck-color-text-muted); font-size: var(--ck-font-size-sm); }
.ck-fact-grid__value {
  margin: 0;
  color: var(--ck-color-text);
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-lg);
  font-weight: var(--ck-font-weight-semibold);
  line-height: var(--ck-line-height-snug);
  overflow-wrap: anywhere;
}
.ck-fact-grid__value--mono { font-family: var(--ck-font-mono); font-size: var(--ck-font-size-md); font-weight: var(--ck-font-weight-medium); line-height: 1.6; }
.ck-fact-grid__link { color: var(--ck-color-link); text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }
.ck-fact-grid__link:hover { text-decoration-thickness: 2px; }
</style>
