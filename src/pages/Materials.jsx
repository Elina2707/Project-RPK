import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useAppSelector } from '../store/hooks'
import {
  showMaterials,
  createMaterial,
  deleteMaterial,
  deleteMaterials,
} from '../store/actions/materialsActions'
import { selectLoading, selectError } from '../store/selectors/materialsSelectors'
import MaterialForm from '../components/MaterialForm'
import MaterialTable from '../components/MaterialTable'
import Spinner from '../components/Spinner'

function Materials() {
  const dispatch = useDispatch()
  const loading = useAppSelector(selectLoading)
  const error = useAppSelector(selectError)

  useEffect(() => {
    dispatch(showMaterials())
  }, [dispatch])

  const handleAddMaterial = (formData) =>
    dispatch(createMaterial(formData)).unwrap()

  const handleDeleteMaterial = (id) =>
    dispatch(deleteMaterial(id))

  const handleDeleteSelected = (ids) =>
    dispatch(deleteMaterials(ids))

  return (
    <section id="materials" className="materials-page">
      <h1>Учёт учебных материалов</h1>

      {error && <p className="error-banner">Ошибка: {error}</p>}
      {loading && <Spinner label="Загрузка данных" />}

      <MaterialForm onAddMaterial={handleAddMaterial} />

      <h2>Материалы</h2>

      <MaterialTable
        onDeleteMaterial={handleDeleteMaterial}
        onDeleteSelected={handleDeleteSelected}
      />
    </section>
  )
}

export default Materials