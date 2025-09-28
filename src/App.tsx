import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import PosGraduacao from './pages/PosGraduacao'
import Preceptoria from './pages/Preceptoria'
import Treinamento from './pages/Treinamento'
import { useTheme } from './hooks/useTheme'

function App() {
  useTheme()
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pos-graduacao" element={<PosGraduacao />} />
          <Route path="/preceptoria" element={<Preceptoria />} />
          <Route path="/treinamento" element={<Treinamento />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
