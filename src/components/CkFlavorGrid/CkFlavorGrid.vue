<script setup lang="ts">
/**
 * Grille « Les saveurs du moment » : bento en desktop (la 1re tuile, featured, occupe 2 rangées),
 * carrousel horizontal à faire glisser en mobile. Mettre des CkFlavorTile dans le slot.
 */
export interface CkFlavorGridProps {
  /** Indication mobile sous le titre, ex. « Faites glisser pour tout voir → ». */
  swipeHint?: string
  /** Nom accessible de la liste. */
  label?: string
}

withDefaults(defineProps<CkFlavorGridProps>(), { label: 'Saveurs' })
</script>

<template>
  <div class="ck-flavor-grid">
    <p v-if="swipeHint" class="ck-flavor-grid__hint">{{ swipeHint }}</p>
    <div class="ck-flavor-grid__track" role="region" :aria-label="label" tabindex="0">
      <slot />
    </div>
  </div>
</template>

<style>
.ck-flavor-grid__hint { margin: 0 0 var(--ck-space-3); color: var(--ck-color-text-muted); font-family: var(--ck-font-sans); font-size: var(--ck-font-size-sm); }
.ck-flavor-grid__track > * { min-width: 0; }

/* Mobile : carrousel à défilement magnétique, la tuile suivante dépasse pour inviter au geste. */
@media (max-width: 767.98px) {
  .ck-flavor-grid__track {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 78%;
    gap: var(--ck-space-3);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--ck-space-4);
    margin-inline: calc(-1 * var(--ck-space-4));
    padding: 2px var(--ck-space-4) var(--ck-space-2);
    scrollbar-width: none;
  }
  .ck-flavor-grid__track::-webkit-scrollbar { display: none; }
  .ck-flavor-grid__track > * { scroll-snap-align: start; }
  .ck-flavor-grid__track .ck-flavor-tile--featured .ck-flavor-tile__media { flex: none; aspect-ratio: 16 / 10.5; min-height: 0; }
}

/* Tablette et plus : grille ; la tuile featured prend deux rangées en desktop. */
@media (min-width: 768px) {
  .ck-flavor-grid__hint { display: none; }
  .ck-flavor-grid__track { display: grid; gap: var(--ck-space-5); grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .ck-flavor-grid__track { grid-template-columns: 2fr 1fr 1fr; }
  .ck-flavor-grid__track > .ck-flavor-tile--featured { grid-row: span 2; }
}
</style>
