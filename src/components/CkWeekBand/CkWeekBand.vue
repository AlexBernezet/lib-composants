<script setup lang="ts">
import type { WeekDay } from '../../types'

/** Bandeau cacao « Ouvert seulement le weekend » avec les jours de la semaine. */
export interface CkWeekBandProps {
  title: string
  text?: string
  days?: WeekDay[]
  /** Ex. « Commandes ouvertes jusqu'à la veille, 20h. » */
  footnote?: string
  openLabel?: string
}

withDefaults(defineProps<CkWeekBandProps>(), {
  openLabel: 'Ouvert',
  days: () => [
    { label: 'Lun', short: 'L' },
    { label: 'Mar', short: 'M' },
    { label: 'Mer', short: 'M' },
    { label: 'Jeu', short: 'J' },
    { label: 'Ven', short: 'V' },
    { label: 'Sam', short: 'S', open: true },
    { label: 'Dim', short: 'D', open: true },
  ],
})
</script>

<template>
  <section class="ck-week-band">
    <div class="ck-week-band__copy">
      <h2 class="ck-week-band__title">{{ title }}</h2>
      <p v-if="text" class="ck-week-band__text">{{ text }}</p>
    </div>
    <div class="ck-week-band__week">
      <ul class="ck-week-band__days">
        <li
          v-for="(day, i) in days"
          :key="i"
          class="ck-week-band__day"
          :class="{ 'ck-week-band__day--open': day.open }"
        >
          <span class="ck-week-band__label">
            <span class="ck-visually-hidden">{{ day.label }}</span>
            <span class="ck-week-band__long" aria-hidden="true">{{ day.label }}</span>
            <span class="ck-week-band__short" aria-hidden="true">{{ day.short }}</span>
          </span>
          <template v-if="day.open">
            <span v-if="day.date" class="ck-week-band__date">{{ day.date }}</span>
            <span class="ck-week-band__status">{{ openLabel }}</span>
          </template>
          <span v-else class="ck-visually-hidden">fermé</span>
        </li>
      </ul>
      <p v-if="footnote" class="ck-week-band__footnote">{{ footnote }}</p>
    </div>
  </section>
</template>

<style>
.ck-week-band {
  display: grid;
  gap: var(--ck-space-5);
  padding: var(--ck-space-5);
  border-radius: var(--ck-radius-2xl);
  background: var(--ck-color-primary);
  color: var(--ck-color-text-on-dark);
  font-family: var(--ck-font-sans);
}
.ck-week-band p { margin: 0; }
.ck-week-band__title {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: clamp(1.625rem, 1.3rem + 1.3vw, 2.25rem);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: var(--ck-letter-spacing-display);
  line-height: var(--ck-line-height-tight);
}
.ck-week-band__text { margin-top: var(--ck-space-3) !important; opacity: 0.85; font-size: var(--ck-font-size-sm); line-height: var(--ck-line-height-normal); }
.ck-week-band__days { display: flex; gap: var(--ck-space-2); margin: 0; padding: 0; list-style: none; }
.ck-week-band__day {
  display: grid;
  place-content: center;
  justify-items: center;
  flex: 1;
  min-width: 0;
  aspect-ratio: 0.82;
  border-radius: var(--ck-radius-md);
  background: rgb(251 245 236 / 0.08);
  color: rgb(251 245 236 / 0.45);
  font-size: var(--ck-font-size-xs);
}
.ck-week-band__day--open { background: var(--ck-color-accent); color: var(--ck-color-accent-contrast); font-weight: var(--ck-font-weight-semibold); }
.ck-week-band__long,
.ck-week-band__date,
.ck-week-band__status { display: none; }
.ck-week-band__date { font-weight: var(--ck-font-weight-regular); }
.ck-week-band__status { font-size: 0.625rem; }
.ck-week-band__footnote { margin-top: var(--ck-space-3) !important; opacity: 0.75; font-size: var(--ck-font-size-xs); }

@media (min-width: 768px) {
  .ck-week-band { gap: var(--ck-space-6); padding: var(--ck-space-7); }
  .ck-week-band__text { font-size: var(--ck-font-size-md); }
  .ck-week-band__day { aspect-ratio: 0.75; border-radius: var(--ck-radius-lg); font-size: var(--ck-font-size-sm); }
  .ck-week-band__long,
  .ck-week-band__date,
  .ck-week-band__status { display: block; }
  .ck-week-band__date { font-size: var(--ck-font-size-xs); }
  .ck-week-band__short { display: none; }
  .ck-week-band__day { aspect-ratio: auto; min-height: 5.5rem; padding: var(--ck-space-2) 0; }
}

/* Deux colonnes seulement quand la colonne des jours est assez large pour « Sam · 5 déc. · Ouvert ». */
@media (min-width: 1024px) {
  .ck-week-band { grid-template-columns: 1.1fr 1fr; align-items: center; gap: var(--ck-space-7); }
}
</style>
