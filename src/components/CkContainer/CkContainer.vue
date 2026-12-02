<script setup lang="ts">
export interface CkContainerProps {
  as?: string
  /** Largeur maximale : 'md' (720px), 'lg' (token --ck-container-max), 'full'. */
  width?: 'md' | 'lg' | 'full'
}

withDefaults(defineProps<CkContainerProps>(), {
  as: 'div',
  width: 'lg',
})
</script>

<template>
  <component :is="as" class="ck-container" :class="`ck-container--${width}`"><slot /></component>
</template>

<style>
.ck-container {
  width: 100%;
  margin-inline: auto;
  padding-inline: var(--ck-space-4);
  box-sizing: border-box;
}
@media (min-width: 768px) {
  .ck-container { padding-inline: var(--ck-space-6); }
}
.ck-container--md { max-width: 720px; }
.ck-container--lg { max-width: var(--ck-container-max); }
</style>
