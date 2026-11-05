import { Link, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store/store'
import Login from './pages/Login'
import Materials from './pages/Materials'
import About from './pages/About'

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="site-header">
          <Link to="/about" className="site-logo">
            StudyMaterials
          </Link>

          <nav className="site-nav">
            <Link to="/login">Вход</Link>
            <Link to="/materials">Материалы</Link>
            <Link to="/about">О нас</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/about" replace />} />

            <Route path="/login" element={<Login />} />

            <Route path="/materials" element={<Materials />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Provider>
  )
}

export default App