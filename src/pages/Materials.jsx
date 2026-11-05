import { useState } from 'react'
import MaterialForm from '../components/MaterialForm'
import MaterialTable from '../components/MaterialTable'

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

function Materials() {
  const [materials, setMaterials] = useState(initialMaterials)
  const [nextId, setNextId] = useState(
    initialMaterials.length + 1
  )

  function handleAddMaterial(formData) {
    const newMaterial = {
      id: nextId,
      ...formData,
    }

    setMaterials((prev) => [...prev, newMaterial])
    setNextId((prev) => prev + 1)
  }

  function handleDeleteMaterial(id) {
    setMaterials((prev) =>
      prev.filter((material) => material.id !== id)
    )
  }

  return (
    <section id="materials" className="materials-page">
      <h1>Учёт учебных материалов</h1>

      <MaterialForm onAddMaterial={handleAddMaterial} />

      <h2>Материалы</h2>

      <MaterialTable
        materials={materials}
        onDeleteMaterial={handleDeleteMaterial}
      />
    </section>
  )
}

export default Materials