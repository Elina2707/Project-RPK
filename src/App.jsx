import { Link, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store/store'
import Login from './pages/Login'
import Materials from './pages/Materials'
import About from './pages/About'

import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'

function App() {
  return (
    <Provider store={store}>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppBar position="static" color="primary" elevation={2}>
          <Toolbar>
            <Typography
              variant="h6"
              component={Link}
              to="/about"
              sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none', fontWeight: 700 }}
            >
              StudyMaterials
            </Typography>

            <Button color="inherit" component={Link} to="/login">
              Вход
            </Button>
            <Button color="inherit" component={Link} to="/materials">
              Материалы
            </Button>
            <Button color="inherit" component={Link} to="/about">
              О нас
            </Button>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ flex: 1, py: 4 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/about" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Container>
      </Box>
    </Provider>
  )
}

export default App