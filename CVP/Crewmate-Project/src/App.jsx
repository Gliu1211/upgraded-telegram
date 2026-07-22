import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import CreateCrewmate from './pages/CreateCrewmate'
import CrewmateDetail from './pages/CrewmateDetail'
import EditCrewmate from './pages/EditCrewmate'
import Gallery from './pages/Gallery'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="create" element={<CreateCrewmate />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="crew/:id" element={<CrewmateDetail />} />
        <Route path="crew/:id/edit" element={<EditCrewmate />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
