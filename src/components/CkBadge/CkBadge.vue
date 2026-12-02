<script setup lang="ts">
import type { Tone } from '../../types'

export interface CkBadgeProps {
  tone?: Tone
  size?: 'sm' | 'md'
  /** Pastille de couleur avant le libellé (badges de statut). */
  dot?: boolean
}

withDefaults(defineProps<CkBadgeProps>(), {
  tone: 'neutral',
  size: 'md',
})
</script>

<template>
  <span class="ck-badge" :class="[`ck-badge--${tone}`, `ck-badge--${size}`]">
    <span v-if="dot" class="ck-badge__dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<style>
.ck-badge {
  --_bg: var(--ck-color-neutral-bg);
  --_fg: var(--ck-color-neutral);
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  border-radius: var(--ck-radius-full);
  background: var(--_bg);
  color: var(--_fg);
  font-family: var(--ck-font-sans);
  font-weight: var(--ck-font-weight-semibold);
  line-height: 1;
  white-space: nowrap;
}
.ck-badge--sm { padding: 0.3rem 0.6rem; font-size: var(--ck-font-size-xs); }
.ck-badge--md { padding: 0.4rem 0.75rem; font-size: var(--ck-font-size-sm); }
.ck-badge__dot { width: 0.45em; height: 0.45em; border-radius: 50%; background: currentColor; }
.ck-badge--brand { --_bg: var(--ck-color-sand-200); --_fg: var(--ck-color-caramel-700); }
.ck-badge--accent { --_bg: var(--ck-color-accent); --_fg: var(--ck-color-accent-contrast); }
.ck-badge--success { --_bg: var(--ck-color-success-bg); --_fg: var(--ck-color-success); }
.ck-badge--warning { --_bg: var(--ck-color-warning-bg); --_fg: var(--ck-color-warning); }
.ck-badge--danger { --_bg: var(--ck-color-danger-bg); --_fg: var(--ck-color-danger-strong); }
.ck-badge--info { --_bg: var(--ck-color-info-bg); --_fg: var(--ck-color-info); }
</style>
