import { configureStore } from '@reduxjs/toolkit'
import materialsReducer from './slices/materialsSlice'
import typesReducer from './slices/typesSlice'

const store = configureStore({
  reducer: {
    materials: materialsReducer,
    types: typesReducer,
  },
})

export default store