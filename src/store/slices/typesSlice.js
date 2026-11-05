import { createSlice } from '@reduxjs/toolkit'
import { showTypes } from '../actions/typesActions'

const typesSlice = createSlice({
  name: 'types',
  initialState: {
    types: [],
    loading: false,
    loaded: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(showTypes.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(showTypes.fulfilled, (state, action) => {
        state.types = action.payload
        state.loading = false
        state.loaded = true
      })
      .addCase(showTypes.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Неизвестная ошибка'
      })
  },
})

export default typesSlice.reducer