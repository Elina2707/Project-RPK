import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'

function Login() {
  function handleSubmit(event) {
    event.preventDefault()
    alert('Авторизация пока не подключена')
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
      <Card sx={{ maxWidth: 400, width: '100%' }} elevation={3}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 2 }}>
            <Typography fontSize={40}>📚</Typography>
            <Typography variant="h5" fontWeight={700}>
              Учёт учебных материалов
            </Typography>
            <Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>
              Войдите в систему для продолжения
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField label="Логин" placeholder="Введите логин" required fullWidth />
            <TextField label="Пароль" type="password" placeholder="Введите пароль" required fullWidth />
            <Button type="submit" variant="contained" size="large" fullWidth>
              Войти
            </Button>
          </Box>

          <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2 }}>
            Нет аккаунта? Обратитесь к администратору.
          </Typography>

          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Button component={Link} to="/materials" variant="outlined">
              Перейти к материалам (демо)
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default Login