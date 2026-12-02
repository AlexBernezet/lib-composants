<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  /** Absent sur le dernier élément (page courante). */
  href?: string
}

/** Fil d'Ariane : <nav><ol>, dernier élément aria-current="page" sans lien. */
export interface CkBreadcrumbProps {
  items: BreadcrumbItem[]
  label?: string
}

withDefaults(defineProps<CkBreadcrumbProps>(), { label: 'Fil d’Ariane' })
</script>

<template>
  <nav class="ck-breadcrumb" :aria-label="label">
    <ol class="ck-breadcrumb__list">
      <li v-for="(item, i) in items" :key="`${i}-${item.label}`" class="ck-breadcrumb__item">
        <a v-if="item.href && i < items.length - 1" :href="item.href" class="ck-breadcrumb__link ck-focus-ring">{{ item.label }}</a>
        <span v-else :aria-current="i === items.length - 1 ? 'page' : undefined">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style>
.ck-breadcrumb { font-family: var(--ck-font-sans); font-size: var(--ck-font-size-xs); color: var(--ck-color-text-muted); }
.ck-breadcrumb__list { display: flex; flex-wrap: wrap; gap: 0.35rem; margin: 0; padding: 0; list-style: none; }
.ck-breadcrumb__item { display: inline-flex; align-items: center; gap: 0.35rem; }
.ck-breadcrumb__item + .ck-breadcrumb__item::before { content: '›'; color: var(--ck-color-text-subtle); }
.ck-breadcrumb__link { color: var(--ck-color-link); text-decoration: none; border-radius: var(--ck-radius-sm); }
.ck-breadcrumb__link:hover { text-decoration: underline; text-underline-offset: 3px; }
.ck-breadcrumb [aria-current='page'] { color: var(--ck-color-text); font-weight: var(--ck-font-weight-medium); }
</style>
