import { createSlice } from '@reduxjs/toolkit'
import {
  createMaterial,
  deleteMaterial,
  deleteMaterials,
  showMaterials,
} from '../actions/materialsActions'

const materialsSlice = createSlice({
  name: 'materials',
  initialState: {
    materials: [],
    loading: false,
    loaded: false,
    error: null,
    sort: { field: null, direction: null },
    filters: { title: '', subject: '', author: '', type: '', year: '' },
    pagination: { page: 1, pageSize: 5 },
    visibleColumns: ['id', 'title', 'subject', 'author', 'type', 'year'],
    selectedIds: [],
  },
  reducers: {
    setSort(state, action) {
      const { field, direction } = action.payload
      state.sort = { field, direction }
    },
    setFilter(state, action) {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1
    },
    resetFilters(state) {
      state.filters = { title: '', subject: '', author: '', type: '', year: '' }
      state.pagination.page = 1
    },
    setPage(state, action) {
      state.pagination.page = action.payload
    },
    setPageSize(state, action) {
      state.pagination.pageSize = action.payload
      state.pagination.page = 1
    },
    toggleColumn(state, action) {
      const col = action.payload
      if (state.visibleColumns.includes(col)) {
        state.visibleColumns = state.visibleColumns.filter((c) => c !== col)
      } else {
        state.visibleColumns.push(col)
      }
    },
    toggleSelect(state, action) {
      const id = action.payload
      if (state.selectedIds.includes(id)) {
        state.selectedIds = state.selectedIds.filter((x) => x !== id)
      } else {
        state.selectedIds.push(id)
      }
    },
    selectAll(state, action) {
      state.selectedIds = action.payload
    },
    clearSelection(state) {
      state.selectedIds = []
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(showMaterials.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(showMaterials.fulfilled, (state, action) => {
        state.materials = action.payload
        state.loading = false
        state.loaded = true
      })
      .addCase(showMaterials.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Неизвестная ошибка'
      })
      .addCase(createMaterial.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createMaterial.fulfilled, (state, action) => {
        const nextId = Math.max(0, ...state.materials.map((m) => m.id)) + 1
        state.materials.push({ id: nextId, ...action.payload })
        state.loading = false
      })
      .addCase(createMaterial.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Неизвестная ошибка'
      })
      .addCase(deleteMaterial.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteMaterial.fulfilled, (state, action) => {
        state.materials = state.materials.filter((m) => m.id !== action.payload)
        state.selectedIds = state.selectedIds.filter((id) => id !== action.payload)
        state.loading = false
      })
      .addCase(deleteMaterial.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Неизвестная ошибка'
      })
      .addCase(deleteMaterials.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteMaterials.fulfilled, (state, action) => {
        const ids = new Set(action.payload)
        state.materials = state.materials.filter((m) => !ids.has(m.id))
        state.selectedIds = []
        state.loading = false
      })
      .addCase(deleteMaterials.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Неизвестная ошибка'
      })
  },
})

export const {
  setSort,
  setFilter,
  resetFilters,
  setPage,
  setPageSize,
  toggleColumn,
  toggleSelect,
  selectAll,
  clearSelection,
} = materialsSlice.actions

export default materialsSlice.reducer