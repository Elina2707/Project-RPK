import MaterialRow from './MaterialRow'

const materials = [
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

function MaterialTable({ materials, onDeleteMaterial }) {
  return (
    <table className="materials-table">
      <thead>
        <tr>
          <th>Id</th>
          <th>Название</th>
          <th>Дисциплина</th>
          <th>Автор</th>
          <th>Тип</th>
          <th>Год</th>
          <th>Действие</th>
        </tr>
      </thead>
      <tbody>
        {materials.length === 0 ? (
          <tr>
            <td colSpan="7" style={{ textAlign: 'center' }}>
              Пока нет ни одного материала
            </td>
          </tr>
        ) : (
          materials.map((material, index) => (
            <MaterialRow key={material.id} material={material} rowNumber={index + 1} onDeleteMaterial={onDeleteMaterial}/>
          ))
        )}
      </tbody>
    </table>
  )
}

export default MaterialTable