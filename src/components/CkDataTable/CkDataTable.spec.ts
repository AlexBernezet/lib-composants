import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CkDataTable from './CkDataTable.vue'

const columns = [
  { key: 'title', label: 'Projet' },
  { key: 'status', label: 'Statut' },
  { key: 'actions', label: 'Actions', align: 'end' as const, hideLabel: true },
]
const rows = [
  { id: 1, title: 'Projet A', status: 'published' },
  { id: 2, title: 'Projet B', status: 'draft' },
]

describe('CkDataTable', () => {
  it('vrai tableau avec en-têtes et slots de cellule', () => {
    const w = mount(CkDataTable, {
      props: { columns, rows, rowKey: 'id', caption: 'Études de cas' },
      slots: { 'cell-status': '<template #cell-status="{ value }"><b>{{ value }}</b></template>' },
    })
    expect(w.findAll('th[scope="col"]').map((t) => t.text())).toEqual(['Projet', 'Statut', 'Actions'])
    expect(w.get('caption').text()).toBe('Études de cas')
    expect(w.get('.ck-data-table').attributes('tabindex')).toBe('0')
    const cells = w.findAll('tbody tr')[0]!.findAll('td')
    expect(cells[0]!.text()).toBe('Projet A')
    expect(cells[1]!.get('b').text()).toBe('published')
    expect(cells[2]!.classes()).toContain('ck-data-table__cell--end')
  })

  it('état vide', () => {
    const w = mount(CkDataTable, { props: { columns, rows: [], rowKey: 'id', emptyText: 'Rien ici' } })
    const td = w.get('tbody td')
    expect(td.text()).toBe('Rien ici')
    expect(td.attributes('colspan')).toBe('3')
  })
})
