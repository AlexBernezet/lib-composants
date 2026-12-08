<script setup lang="ts">
import type { NavLink } from '../../types'

export interface SidebarNavItem {
  label: string
  href: string
  /** Pastille caramel (ex. nombre de demandes non lues). */
  count?: number
}

/** Navigation latérale de l'admin, sur fond cacao. Au-dessus du contenu en mobile, jamais fixe. */
export interface CkSidebarNavProps {
  items: SidebarNavItem[]
  /** href de la page courante (aria-current="page"). */
  current?: string
  title?: string
  logoSrc?: string
  /** Lien en pied de menu (ex. « ← Voir le site »). */
  footerLink?: NavLink
  /** Libellé accessible du <nav>. */
  label?: string
}

withDefaults(defineProps<CkSidebarNavProps>(), { label: 'Menu principal' })
defineSlots<{ header?: () => unknown; footer?: () => unknown }>()
</script>

<template>
  <nav class="ck-sidebar-nav" :aria-label="label">
    <div v-if="$slots.header || title || logoSrc" class="ck-sidebar-nav__header">
      <slot name="header">
        <img v-if="logoSrc" :src="logoSrc" alt="" class="ck-sidebar-nav__logo" width="40" height="40" />
        <span v-if="title" class="ck-sidebar-nav__title">{{ title }}</span>
      </slot>
    </div>
    <ul class="ck-sidebar-nav__list">
      <li v-for="item in items" :key="item.href">
        <a
          :href="item.href"
          class="ck-sidebar-nav__link ck-focus-ring"
          :class="{ 'ck-sidebar-nav__link--current': item.href === current }"
          :aria-current="item.href === current ? 'page' : undefined"
        >
          <span>{{ item.label }}</span>
          <span v-if="item.count" class="ck-sidebar-nav__count">{{ item.count }}</span>
        </a>
      </li>
    </ul>
    <div v-if="$slots.footer || footerLink" class="ck-sidebar-nav__footer">
      <slot name="footer">
        <a v-if="footerLink" :href="footerLink.href" class="ck-sidebar-nav__footer-link ck-focus-ring">{{ footerLink.label }}</a>
      </slot>
    </div>
  </nav>
</template>

<style>
.ck-sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: var(--ck-space-5);
  box-sizing: border-box;
  padding: var(--ck-space-5) var(--ck-space-4);
  border-radius: var(--ck-radius-2xl);
  background: var(--ck-color-primary);
  color: var(--ck-color-text-on-dark-muted);
  font-family: var(--ck-font-sans);
}
.ck-sidebar-nav__header { display: flex; align-items: center; gap: var(--ck-space-3); padding-inline: var(--ck-space-1); }
.ck-sidebar-nav__logo { width: 2.5rem; height: 2.5rem; object-fit: contain; flex: none; }
.ck-sidebar-nav__title {
  color: var(--ck-color-text-on-dark);
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
}
.ck-sidebar-nav__list { display: grid; gap: var(--ck-space-1); margin: 0; padding: 0; list-style: none; }
.ck-sidebar-nav__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ck-space-3);
  min-height: 2.75rem;
  padding: var(--ck-space-2) var(--ck-space-4);
  box-sizing: border-box;
  border-radius: var(--ck-radius-md);
  color: inherit;
  font-size: var(--ck-font-size-md);
  text-decoration: none;
  transition: background-color var(--ck-duration-fast) var(--ck-easing);
}
.ck-sidebar-nav__link:hover { background: rgb(251 245 236 / 0.06); color: var(--ck-color-text-on-dark); }
.ck-sidebar-nav__link--current,
.ck-sidebar-nav__link--current:hover { background: var(--ck-color-cocoa-700); color: var(--ck-color-text-on-dark); font-weight: var(--ck-font-weight-semibold); }
.ck-sidebar-nav__count {
  min-width: 2.25rem;
  padding: 0.25rem 0.6rem;
  box-sizing: border-box;
  border-radius: var(--ck-radius-full);
  background: var(--ck-color-accent);
  color: var(--ck-color-accent-contrast);
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-bold);
  text-align: center;
  line-height: 1.2;
}
.ck-sidebar-nav__footer { margin-top: auto; padding-inline: var(--ck-space-1); }
.ck-sidebar-nav__footer-link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: inherit;
  font-size: var(--ck-font-size-sm);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.ck-sidebar-nav__footer-link:hover { color: var(--ck-color-text-on-dark); }

@media (min-width: 768px) {
  .ck-sidebar-nav { min-height: 100%; padding: var(--ck-space-5); }
}
</style>
