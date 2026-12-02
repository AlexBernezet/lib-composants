<script setup lang="ts">
import type { IconName } from '../CkIcon/icons'
import CkIcon from '../CkIcon/CkIcon.vue'
import CkContainer from '../CkContainer/CkContainer.vue'

export interface NavTabItem {
  label: string
  href: string
  icon?: IconName
}

/** Onglets de navigation entre sections (admin : Commandes, Calendrier, Produits). Liens, pas des onglets ARIA. */
export interface CkNavTabsProps {
  items: NavTabItem[]
  /** href de l'onglet actif. */
  current?: string
  /** Nom accessible de la navigation. */
  label?: string
}

withDefaults(defineProps<CkNavTabsProps>(), { label: 'Sections' })

defineSlots<{ end?: () => unknown }>()
</script>

<template>
  <div class="ck-nav-tabs">
    <CkContainer class="ck-nav-tabs__inner">
      <nav class="ck-nav-tabs__list" :aria-label="label">
        <a
          v-for="item in items"
          :key="item.href"
          :href="item.href"
          class="ck-nav-tabs__tab ck-focus-ring"
          :aria-current="item.href === current ? 'page' : undefined"
        >
          <CkIcon v-if="item.icon" :name="item.icon" size="1.125rem" />
          {{ item.label }}
        </a>
      </nav>
      <div v-if="$slots.end" class="ck-nav-tabs__end"><slot name="end" /></div>
    </CkContainer>
  </div>
</template>

<style>
.ck-nav-tabs {
  background: var(--ck-color-surface);
  border-bottom: 1px solid var(--ck-color-border);
  font-family: var(--ck-font-sans);
}
.ck-nav-tabs__inner { display: flex; align-items: center; justify-content: space-between; gap: var(--ck-space-4); }
.ck-nav-tabs__list {
  display: flex;
  gap: var(--ck-space-1);
  margin-inline: calc(-1 * var(--ck-space-3));
  overflow-x: auto;
  scrollbar-width: none;
}
.ck-nav-tabs__tab {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--ck-space-2);
  padding: var(--ck-space-4) var(--ck-space-3) calc(var(--ck-space-4) - 3px);
  border-bottom: 3px solid transparent;
  color: var(--ck-color-text-muted);
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-medium);
  text-decoration: none;
  outline-offset: -4px !important;
  transition: color var(--ck-duration-fast) var(--ck-easing), border-color var(--ck-duration-fast) var(--ck-easing);
}
.ck-nav-tabs__tab:hover { color: var(--ck-color-text); }
.ck-nav-tabs__tab[aria-current='page'] {
  border-bottom-color: var(--ck-color-caramel-700);
  color: var(--ck-color-text);
  font-weight: var(--ck-font-weight-semibold);
}
.ck-nav-tabs__end { display: none; }
@media (min-width: 768px) {
  .ck-nav-tabs__list { gap: var(--ck-space-2); }
  .ck-nav-tabs__tab { padding-inline: var(--ck-space-4); font-size: var(--ck-font-size-md); }
  .ck-nav-tabs__end { display: block; font-size: var(--ck-font-size-sm); }
}
</style>
