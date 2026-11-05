import { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import Spinner from './Spinner'

const emptyForm = {
  title: '',
  subject: '',
  author: '',
  type: 'Учебник',
  year: new Date().getFullYear(),
}

function MaterialForm({ onAddMaterial }) {
  const [form, setForm] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submitTimeout = useRef(null)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    if (!form.title || !form.subject || !form.author) {
      alert('Заполните все поля формы')
      return
    }

    setIsSubmitting(true)
    submitTimeout.current = window.setTimeout(() => {
      onAddMaterial(form)
        .then(() => setForm(emptyForm))
        .catch((error) => {
          const message =
            error?.message ?? 'Не удалось добавить материал. Попробуйте ещё раз.'
          alert(message)
        })
        .finally(() => setIsSubmitting(false))
    }, 500)
  }

  return (
    <form className="material-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <span className="form-legend">Материал</span>
        <label>
          Название
          <input type="text" name="title" value={form.title} onChange={handleChange} disabled={isSubmitting} />
        </label>
        <label>
          Дисциплина
          <input type="text" name="subject" value={form.subject} onChange={handleChange} disabled={isSubmitting} />
        </label>
        <label>
          Автор
          <input type="text" name="author" value={form.author} onChange={handleChange} disabled={isSubmitting} />
        </label>
      </div>

      <div className="form-group">
        <span className="form-legend">Тип</span>
        <label>
          Тип
          <select name="type" value={form.type} onChange={handleChange} disabled={isSubmitting}>
            <option>Учебник</option>
            <option>Методичка</option>
            <option>Презентация</option>
            <option>Лабораторная</option>
          </select>
        </label>
      </div>

      <div className="form-group">
        <span className="form-legend">Год</span>
        <label>
          Год
          <input type="number" name="year" value={form.year} onChange={handleChange} disabled={isSubmitting} />
        </label>
      </div>

      <button type="submit" className="add-btn" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Spinner label="Добавляем материал" />
            Добавляем...
          </>
        ) : (
          'Добавить материал'
        )}
      </button>
    </form>
  )
}

export default MaterialForm