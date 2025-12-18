import { Routes, Route } from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'
import Dashboard from './pages/Dashboard'
import Items from './pages/Items'
import Movements from './pages/Movements'
import History from './pages/History'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/itens" element={<Items />} />
        <Route path="/movimentacoes" element={<Movements />} />
        <Route path="/historico" element={<History />} />
      </Route>
    </Routes>
  )
}
