import { createAsyncThunk } from '@reduxjs/toolkit'
import types from '../../types'

export const showTypes = createAsyncThunk(
  'types/showTypes',
  async () => types,
)