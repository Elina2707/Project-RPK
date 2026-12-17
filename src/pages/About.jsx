import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Button from '@mui/material/Button'

function About() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box
        sx={{
          textAlign: 'center',
          p: 4,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #f3e8ff, #ede9fe)',
        }}
      >
        <Typography variant="h4" gutterBottom fontWeight={700}>
          О системе учёта учебных материалов
        </Typography>
        <Typography color="text.secondary">
          Порядок в материалах — залог успешной учёбы!
        </Typography>
      </Box>

      <Card elevation={2}>
        <CardContent>
          <Typography variant="h6" gutterBottom>Наша система</Typography>
          <Typography paragraph>
            StudyMaterials — это удобная система, где хранятся сведения об учебниках,
            методичках, презентациях и лабораторных работах.
          </Typography>
          <Typography>
            Мы стремимся создать комфортные условия для преподавателей и студентов,
            а также помочь систематизировать учебные материалы.
          </Typography>
        </CardContent>
      </Card>

      <Card elevation={2}>
        <CardContent>
          <Typography variant="h6" gutterBottom>Возможности системы</Typography>
          <List dense>
            {[
              'Добавление учебников',
              'Учёт методичек',
              'Хранение презентаций',
              'Учёт лабораторных работ',
              'Просмотр и удаление записей',
            ].map((t) => (
              <ListItem key={t} disableGutters>
                <ListItemText primary={`• ${t}`} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      <Card elevation={2}>
        <CardContent>
          <Typography variant="h6" gutterBottom>Наши преимущества</Typography>
          <List dense>
            {[
              'Удобный интерфейс для работы с материалами',
              'Быстрый поиск и фильтрация',
              'Учёт дисциплин и авторов',
              'Забота о порядке в учебном процессе',
            ].map((t) => (
              <ListItem key={t} disableGutters>
                <ListItemText primary={`• ${t}`} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      <Typography align="center" color="text.secondary" variant="body2">
        StudyMaterials — знания начинаются с порядка
      </Typography>

      <Box sx={{ textAlign: 'center' }}>
        <Button component={Link} to="/login" variant="contained" size="large">
          Перейти к входу
        </Button>
      </Box>
    </Box>
  )
}

export default About