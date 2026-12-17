import { createSelector } from '@reduxjs/toolkit'

const selectMaterialsState = (state) => state.materials

export const selectAllMaterials = (state) => selectMaterialsState(state).materials
export const selectLoading = (state) => selectMaterialsState(state).loading
export const selectError = (state) => selectMaterialsState(state).error
export const selectSort = (state) => selectMaterialsState(state).sort
export const selectFilters = (state) => selectMaterialsState(state).filters
export const selectPagination = (state) => selectMaterialsState(state).pagination
export const selectVisibleColumns = (state) => selectMaterialsState(state).visibleColumns
export const selectSelectedIds = (state) => selectMaterialsState(state).selectedIds

export const selectFilteredSorted = createSelector(
  [selectAllMaterials, selectFilters, selectSort],
  (materials, filters, sort) => {
    let result = [...materials]

    const f = filters
    if (f.title) result = result.filter((m) => m.title.toLowerCase().includes(f.title.toLowerCase()))
    if (f.subject) result = result.filter((m) => m.subject.toLowerCase().includes(f.subject.toLowerCase()))
    if (f.author) result = result.filter((m) => m.author.toLowerCase().includes(f.author.toLowerCase()))
    if (f.type) result = result.filter((m) => m.type === f.type)
    if (f.year) result = result.filter((m) => String(m.year).includes(f.year))

    if (sort.field && sort.direction) {
      const dir = sort.direction === 'asc' ? 1 : -1
      result.sort((a, b) => {
        const va = a[sort.field]
        const vb = b[sort.field]
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
        return String(va).localeCompare(String(vb), 'ru') * dir
      })
    }

    return result
  }
)

export const selectPaginated = createSelector(
  [selectFilteredSorted, selectPagination],
  (items, { page, pageSize }) => {
    const start = (page - 1) * pageSize
    return items.slice(start, start + pageSize)
  }
)

export const selectTotals = createSelector([selectFilteredSorted], (items) => ({
  count: items.length,
  totalYear: items.reduce((sum, m) => sum + Number(m.year || 0), 0),
}))