function MaterialRow({ material, rowNumber, onDeleteMaterial }) {
  return (
    <tr>
      <td>{rowNumber}</td>
      <td>{material.title}</td>
      <td>{material.subject}</td>
      <td>{material.author}</td>
      <td><span className={`badge badge-${material.type.toLowerCase()}`}>{material.type}</span></td>
      <td>{material.year}</td>
      <td><button className="delete-btn" onClick={() => onDeleteMaterial(material.id)}>Удалить</button></td>
    </tr>
  )
}
export default MaterialRow