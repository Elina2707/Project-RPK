import { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Spinner from './Spinner'
import ErrorDialog from './ErrorDialog'
import { fetchValidationRules } from '../services/validationService'

const emptyForm = {
  title: '',
  subject: '',
  author: '',
  type: 'Учебник',
  year: new Date().getFullYear(),
}

function MaterialForm({ onAddMaterial }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [rules, setRules] = useState(null)
  const [dialog, setDialog] = useState({ open: false, errors: [] })

  useEffect(() => {
    let mounted = true
    fetchValidationRules().then((r) => mounted && setRules(r))
    return () => { mounted = false }
  }, [])

  const formik = useFormik({
    initialValues: emptyForm,
    validateOnChange: true,
    validateOnBlur: true,
    validate: (values) => {
      const errors = {}
      if (!rules) return errors

      if (!values.title.trim()) errors.title = 'Название обязательно'
      else if (values.title.trim().length < rules.title.min) errors.title = `Минимум ${rules.title.min} символов`
      else if (values.title.length > rules.title.max) errors.title = `Максимум ${rules.title.max} символов`

      if (!values.subject.trim()) errors.subject = 'Дисциплина обязательна'
      else if (!rules.subjects.includes(values.subject.trim())) errors.subject = `Допустимые: ${rules.subjects.join(', ')}`

      if (!values.author.trim()) errors.author = 'Автор обязателен'
      else if (!rules.authorPattern.test(values.author.trim())) errors.author = 'Формат: "Иванов И.И." или "Иванов Иван Иванович"'

      const year = Number(values.year)
      if (!year || year < rules.year.min || year > rules.year.max) errors.year = `Год от ${rules.year.min} до ${rules.year.max}`

      if (!rules.types.includes(values.type)) errors.type = 'Недопустимый тип'

      return errors
    },
    onSubmit: async (values, { resetForm }) => {
      if (isSubmitting) return
      setIsSubmitting(true)
      try {
        await onAddMaterial(values)
        resetForm()
      } catch (error) {
        setDialog({ open: true, errors: [error?.message ?? 'Не удалось добавить материал.'] })
      } finally {
        setIsSubmitting(false)
      }
    },
  })

  const disabled = isSubmitting || !rules
  const errProps = (name) => ({
    error: formik.touched[name] && Boolean(formik.errors[name]),
    helperText: formik.touched[name] && formik.errors[name],
  })

  return (
    <>
      <Card elevation={2} sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Добавить материал</Typography>

          <Box component="form" onSubmit={formik.handleSubmit} noValidate sx={{ display: 'grid', gap: 2 }}>
            <TextField
              label="Название"
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={disabled}
              required
              fullWidth
              {...errProps('title')}
            />

            <TextField
              label="Дисциплина"
              name="subject"
              value={formik.values.subject}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={disabled}
              required
              fullWidth
              {...errProps('subject')}
            />

            <TextField
              label="Автор"
              name="author"
              value={formik.values.author}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={disabled}
              required
              fullWidth
              {...errProps('author')}
            />

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <TextField
                select
                label="Тип"
                name="type"
                value={formik.values.type}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                disabled={disabled}
                fullWidth
                {...errProps('type')}
              >
                {(rules?.types ?? []).map((t) => (
                  <MenuItem key={t} value={t}>{t}</MenuItem>
                ))}
              </TextField>

              <TextField
                type="number"
                label="Год"
                name="year"
                value={formik.values.year}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                disabled={disabled}
                fullWidth
                {...errProps('year')}
              />
            </Box>

            <Box>
              <Button type="submit" variant="contained" disabled={disabled} size="large">
                {isSubmitting ? (
                  <>
                    <Spinner label="Добавляем" /> Добавляем...
                  </>
                ) : 'Добавить материал'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <ErrorDialog
        open={dialog.open}
        errors={dialog.errors}
        onClose={() => setDialog({ open: false, errors: [] })}
      />
    </>
  )
}

export default MaterialForm