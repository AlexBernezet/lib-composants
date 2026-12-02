<script setup lang="ts">
import { computed } from 'vue'
import CkIcon from '../CkIcon/CkIcon.vue'

export type CalendarDayState = 'open' | 'almost-full' | 'full' | 'closed'

export interface CalendarDay {
  state: CalendarDayState
  /** Ex. « 6 créneaux », « Complet », « Fermé · Noël ». */
  info?: string
  /** Remplissage de 0 à 1 (jauge). */
  fill?: number
  /** Jour passé : estompé, reste consultable. */
  muted?: boolean
}

/**
 * Calendrier mensuel de l'admin. Seuls les jours présents dans `days` sont cliquables
 * (les jours de semaine restent fermés) ; un jour `closed` présent = fermeture exceptionnelle.
 */
export interface CkCalendarMonthProps {
  /** État des jours réglables, par date « AAAA-MM-JJ ». Le mois affiché est v-model:month (« AAAA-MM »). */
  days: Record<string, CalendarDay>
  /** Date du jour « AAAA-MM-JJ », pour le bouton « Aujourd'hui ». */
  today?: string
  locale?: string
  hideLegend?: boolean
}

const props = withDefaults(defineProps<CkCalendarMonthProps>(), { locale: 'fr-FR' })
const month = defineModel<string>('month', { required: true })
const selected = defineModel<string>('selected')

const pad = (n: number) => String(n).padStart(2, '0')
const parts = computed(() => month.value.split('-').map(Number) as [number, number])

const title = computed(() => {
  const [y, m] = parts.value
  const s = new Date(y, m - 1, 1).toLocaleDateString(props.locale, { month: 'long', year: 'numeric' })
  return s.charAt(0).toUpperCase() + s.slice(1)
})

const weekdays = computed(() =>
  // 5 janvier 2026 est un lundi.
  Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 5 + i).toLocaleDateString(props.locale, { weekday: 'short' }).replace('.', '')),
)

interface Cell { iso: string; day: number; inMonth: boolean; info?: CalendarDay; label: string }

const weeks = computed<Cell[][]>(() => {
  const [y, m] = parts.value
  const first = new Date(y, m - 1, 1, 12)
  const offset = (first.getDay() + 6) % 7 // lundi = 0
  const total = Math.ceil((offset + new Date(y, m, 0).getDate()) / 7) * 7
  const cells: Cell[] = []
  for (let i = 0; i < total; i++) {
    const d = new Date(y, m - 1, 1 - offset + i, 12)
    const iso = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
    const inMonth = d.getMonth() === m - 1
    const info = inMonth ? props.days[iso] : undefined
    const long = d.toLocaleDateString(props.locale, { weekday: 'long', day: 'numeric', month: 'long' })
    cells.push({ iso, day: d.getDate(), inMonth, info, label: info?.info ? `${long}, ${info.info}` : long })
  }
  return Array.from({ length: total / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7))
})

function shift(n: number) {
  const [y, m] = parts.value
  const d = new Date(y, m - 1 + n, 1)
  month.value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`
}
function goToday() {
  if (props.today) month.value = props.today.slice(0, 7)
}
</script>

<template>
  <div class="ck-cal">
    <div class="ck-cal__nav">
      <div class="ck-cal__month">
        <button type="button" class="ck-cal__arrow ck-focus-ring" aria-label="Mois précédent" @click="shift(-1)"><CkIcon name="chevron-left" size="1.1rem" /></button>
        <h2 class="ck-cal__title" aria-live="polite">{{ title }}</h2>
        <button type="button" class="ck-cal__arrow ck-focus-ring" aria-label="Mois suivant" @click="shift(1)"><CkIcon name="chevron-right" size="1.1rem" /></button>
      </div>
      <button v-if="today" type="button" class="ck-cal__today ck-focus-ring" @click="goToday">Aujourd’hui</button>
    </div>

    <table class="ck-cal__grid">
      <thead>
        <tr>
          <th v-for="(w, i) in weekdays" :key="w" scope="col" :class="{ 'ck-cal__weekend': i >= 5 }">{{ w }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(week, wi) in weeks" :key="wi">
          <td v-for="c in week" :key="c.iso">
            <button
              v-if="c.info"
              type="button"
              class="ck-cal__day ck-focus-ring"
              :class="[`ck-cal__day--${c.info.state}`, { 'ck-cal__day--muted': c.info.muted, 'ck-cal__day--selected': selected === c.iso, 'ck-cal__day--today': c.iso === today }]"
              :aria-pressed="selected === c.iso"
              :aria-label="c.label"
              @click="selected = c.iso"
            >
              <span class="ck-cal__num">{{ c.day }}</span>
              <span v-if="c.info.info" class="ck-cal__info" aria-hidden="true">{{ c.info.info }}</span>
              <span v-if="c.info.fill" class="ck-cal__bar" aria-hidden="true"><span :style="{ width: `${Math.min(1, c.info.fill) * 100}%` }" /></span>
            </button>
            <span v-else class="ck-cal__day ck-cal__day--off" :class="{ 'ck-cal__day--outside': !c.inMonth, 'ck-cal__day--today': c.inMonth && c.iso === today }">
              <span class="ck-cal__num">{{ c.day }}</span>
            </span>
          </td>
        </tr>
      </tbody>
    </table>

    <ul v-if="!hideLegend" class="ck-cal__legend">
      <li><span class="ck-cal__swatch ck-cal__swatch--open" />Ouvert</li>
      <li><span class="ck-cal__swatch ck-cal__swatch--almost-full" />Presque complet</li>
      <li><span class="ck-cal__swatch ck-cal__swatch--full" />Complet</li>
      <li><span class="ck-cal__swatch ck-cal__swatch--closed" />Fermé exceptionnellement</li>
    </ul>
  </div>
</template>

<style>
.ck-cal { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ck-space-4); font-family: var(--ck-font-sans); color: var(--ck-color-text); }
.ck-cal__nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--ck-space-2) var(--ck-space-3); }
.ck-cal__month { display: flex; align-items: center; gap: var(--ck-space-2); min-width: 0; }
.ck-cal__title {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-lg);
  white-space: nowrap;
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
  text-align: center;
}
.ck-cal__arrow {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--ck-color-sand-200);
  color: var(--ck-color-text);
  cursor: pointer;
}
.ck-cal__arrow:hover { background: var(--ck-color-sand-300); }
.ck-cal__today {
  padding: var(--ck-space-2);
  border: 0;
  border-radius: var(--ck-radius-sm);
  background: none;
  color: var(--ck-color-caramel-700);
  font: inherit;
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-semibold);
  cursor: pointer;
}
.ck-cal__grid { width: calc(100% + 6px); border-collapse: separate; border-spacing: 3px; margin: -3px; table-layout: fixed; }
.ck-cal__grid th {
  padding-bottom: var(--ck-space-1);
  color: var(--ck-color-text-muted);
  font-size: var(--ck-font-size-xs);
  font-weight: var(--ck-font-weight-semibold);
  text-transform: capitalize;
}
.ck-cal__grid th.ck-cal__weekend { color: var(--ck-color-caramel-700); }
.ck-cal__grid td { padding: 0; }

.ck-cal__day {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
  min-height: 3rem;
  padding: 0.3rem 0.35rem;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: var(--ck-radius-md);
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
}
button.ck-cal__day { cursor: pointer; transition: border-color var(--ck-duration-fast) var(--ck-easing); }
.ck-cal__num { font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-semibold); font-variant-numeric: tabular-nums; }
.ck-cal__info { display: none; color: var(--ck-color-text-muted); font-size: 0.6875rem; line-height: 1.25; }
.ck-cal__bar { display: block; width: 100%; height: 4px; margin-top: auto; border-radius: var(--ck-radius-full); background: var(--ck-color-sand-200); overflow: hidden; }
.ck-cal__bar > span { display: block; height: 100%; border-radius: inherit; background: var(--ck-color-caramel-500); }

.ck-cal__day--off { color: var(--ck-color-text-muted); }
.ck-cal__day--off .ck-cal__num { font-weight: var(--ck-font-weight-regular); opacity: 0.6; }
.ck-cal__day--outside .ck-cal__num { opacity: 0.3; }
.ck-cal__day--open { background: var(--ck-color-surface); border-color: var(--ck-color-border); }
.ck-cal__day--almost-full { background: var(--ck-color-surface); border: 2px solid var(--ck-color-caramel-500); padding: calc(0.3rem - 1px) calc(0.35rem - 1px); }
.ck-cal__day--almost-full .ck-cal__info,
.ck-cal__day--full .ck-cal__info { color: var(--ck-color-caramel-700); font-weight: var(--ck-font-weight-semibold); }
.ck-cal__day--full { background: var(--ck-color-sand-300); }
.ck-cal__day--full .ck-cal__bar > span { background: var(--ck-color-caramel-700); }
.ck-cal__day--closed { background: var(--ck-color-surface); border: 1px dashed var(--ck-color-border-field); color: var(--ck-color-text-muted); }
button.ck-cal__day:hover:not(.ck-cal__day--selected) { border-color: var(--ck-color-sand-500); }
.ck-cal__day--muted:not(.ck-cal__day--selected) { background: var(--ck-color-bg); border-style: solid; color: var(--ck-color-text-muted); }
.ck-cal__day--today .ck-cal__num { text-decoration: underline 2px var(--ck-color-caramel-500); text-underline-offset: 3px; }
.ck-cal__day--selected { background: var(--ck-color-primary); border-color: var(--ck-color-primary); color: var(--ck-color-text-on-dark); }
.ck-cal__day--selected .ck-cal__info { color: var(--ck-color-text-on-dark) !important; opacity: 0.85; }
.ck-cal__day--selected .ck-cal__bar { background: rgb(255 255 255 / 0.18); }
.ck-cal__day--selected .ck-cal__bar > span { background: var(--ck-color-accent); }

.ck-cal__legend { display: flex; flex-wrap: wrap; gap: var(--ck-space-2) var(--ck-space-5); margin: 0; padding: 0; list-style: none; color: var(--ck-color-text-muted); font-size: var(--ck-font-size-xs); }
.ck-cal__legend li { display: inline-flex; align-items: center; gap: var(--ck-space-2); }
.ck-cal__swatch { width: 0.875rem; height: 0.875rem; border: 1px solid var(--ck-color-border-field); border-radius: 4px; background: var(--ck-color-surface); }
.ck-cal__swatch--almost-full { border-color: var(--ck-color-caramel-500); background: var(--ck-color-caramel-500); }
.ck-cal__swatch--full { background: var(--ck-color-sand-300); }
.ck-cal__swatch--closed { border-style: dashed; }

@media (min-width: 640px) {
  .ck-cal__grid { width: calc(100% + 16px); border-spacing: 8px; margin: -8px; }
  .ck-cal__day { min-height: 5.25rem; padding: 0.6rem; border-radius: var(--ck-radius-lg); }
  .ck-cal__day--almost-full { padding: calc(0.6rem - 1px); }
  .ck-cal__num { font-size: var(--ck-font-size-md); }
  .ck-cal__info { display: block; }
  .ck-cal__title { min-width: 12rem; font-size: var(--ck-font-size-2xl); }
  .ck-cal__arrow { width: 2.25rem; height: 2.25rem; }
}
</style>
