<script setup lang="ts">
export interface DataTableColumn {
  key: string
  label: string
  /** Largeur CSS de la colonne (ex. « 40% », « 8rem »). */
  width?: string
  align?: 'start' | 'end'
  /** Masque le libellé d'en-tête à l'écran (colonne d'actions) ; il reste lu. */
  hideLabel?: boolean
}

/** Tableau de données générique (listes de l'admin). Défile horizontalement en mobile. */
export interface CkDataTableProps {
  columns: DataTableColumn[]
  rows: Record<string, unknown>[]
  /** Clé unique de chaque ligne (ex. « id »). */
  rowKey: string
  emptyText?: string
  /** Titre du tableau, lu par les lecteurs d'écran ; visible si captionVisible. */
  caption?: string
  captionVisible?: boolean
}

withDefaults(defineProps<CkDataTableProps>(), { emptyText: 'Aucun élément pour le moment.' })

defineSlots<
  {
    empty?: () => unknown
  } & {
    [K in `cell-${string}`]?: (props: { row: Record<string, unknown>; value: unknown; index: number }) => unknown
  }
>()

const display = (v: unknown) => (v === null || v === undefined ? '' : String(v))
</script>

<template>
  <div class="ck-data-table" role="region" :aria-label="caption" :tabindex="caption ? 0 : undefined">
    <table class="ck-data-table__table">
      <caption v-if="caption" :class="captionVisible ? 'ck-data-table__caption' : 'ck-visually-hidden'">{{ caption }}</caption>
      <colgroup>
        <col v-for="col in columns" :key="col.key" :style="col.width ? { width: col.width } : undefined" />
      </colgroup>
      <thead>
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            scope="col"
            class="ck-data-table__th"
            :class="{ 'ck-data-table__cell--end': col.align === 'end' }"
          >
            <span :class="{ 'ck-visually-hidden': col.hideLabel }">{{ col.label }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!rows.length">
          <td :colspan="columns.length" class="ck-data-table__empty"><slot name="empty">{{ emptyText }}</slot></td>
        </tr>
        <tr v-for="(row, index) in rows" :key="String(row[rowKey])" class="ck-data-table__row">
          <td
            v-for="col in columns"
            :key="col.key"
            class="ck-data-table__td"
            :class="{ 'ck-data-table__cell--end': col.align === 'end' }"
          >
            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="index">{{ display(row[col.key]) }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.ck-data-table {
  overflow-x: auto;
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  font-family: var(--ck-font-sans);
  -webkit-overflow-scrolling: touch;
}
.ck-data-table:focus-visible { outline: 2px solid var(--ck-color-focus); outline-offset: 2px; }
.ck-data-table__table { width: 100%; min-width: 40rem; border-collapse: collapse; color: var(--ck-color-text); font-size: var(--ck-font-size-md); }
.ck-data-table__caption { padding: var(--ck-space-4) var(--ck-space-5) 0; text-align: start; font-weight: var(--ck-font-weight-semibold); }
.ck-data-table__th {
  padding: var(--ck-space-4) var(--ck-space-5);
  border-bottom: 1px solid var(--ck-color-border-subtle);
  color: var(--ck-color-text-muted);
  font-size: var(--ck-font-size-sm);
  font-weight: var(--ck-font-weight-semibold);
  text-align: start;
  white-space: nowrap;
}
.ck-data-table__td { padding: var(--ck-space-4) var(--ck-space-5); vertical-align: middle; }
.ck-data-table__row + .ck-data-table__row .ck-data-table__td { border-top: 1px solid var(--ck-color-border-subtle); }
.ck-data-table__cell--end { text-align: end; }
.ck-data-table__empty { padding: var(--ck-space-6) var(--ck-space-5); color: var(--ck-color-text-muted); text-align: center; }
</style>
