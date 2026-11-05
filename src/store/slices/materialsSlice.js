import { createSlice } from '@reduxjs/toolkit'
import {
  createMaterial,
  deleteMaterial,
  showMaterials,
} from '../actions/materialsActions'

const materialsSlice = createSlice({
  name: 'materials',
  initialState: {
    materials: [],
    loading: false,
    loaded: false,
    error: null,
  },
  reducers: {},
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
        const nextId =
          Math.max(0, ...state.materials.map((material) => material.id)) + 1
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
        state.materials = state.materials.filter(
          (material) => material.id !== action.payload,
        )
        state.loading = false
      })
      .addCase(deleteMaterial.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Неизвестная ошибка'
      })
  },
})

export default materialsSlice.reducer