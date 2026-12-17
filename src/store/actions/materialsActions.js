import { createAsyncThunk } from '@reduxjs/toolkit'

const initialMaterials = [
  {
    id: 1,
    title: 'Основы алгоритмизации',
    subject: 'Информатика',
    author: 'Иванов И.И.',
    type: 'Учебник',
    year: 2022,
  },
  {
    id: 2,
    title: 'Методичка по лабораторным работам',
    subject: 'Физика',
    author: 'Петрова А.С.',
    type: 'Методичка',
    year: 2023,
  },
]

export const showMaterials = createAsyncThunk('materials/showMaterials', async () => {
  await new Promise((r) => setTimeout(r, 300))
  return initialMaterials
})

export const createMaterial = createAsyncThunk('materials/createMaterial', async (materialData) => {
  await new Promise((r) => setTimeout(r, 300))
  return materialData
})

export const deleteMaterial = createAsyncThunk('materials/deleteMaterial', async (materialId) => {
  await new Promise((r) => setTimeout(r, 200))
  return materialId
})

export const deleteMaterials = createAsyncThunk('materials/deleteMaterials', async (ids) => {
  await new Promise((r) => setTimeout(r, 250))
  return ids
})