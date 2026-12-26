import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'

import Sidebar from './layouts/Sidebar'
import Header from './layouts/Header'
import Dashboard from './pages/Dashboard'
import Threats from './pages/Threats'
import { Construction } from 'lucide-react'

function PendingModule() {

  const location = useLocation()

  const name = location.pathname
    .replace('/', '')
    .replaceAll('-', ' ')

  return (
    <div className="min-h-[70vh] flex flex-col
    items-center justify-center text-center">

      <Construction size={55} className="text-cyan-400 mb-5" />

      <h1 className="text-3xl font-bold capitalize">
        {name}
      </h1>

      <p className="text-slate-400 mt-3">
        Module development pending.
      </p>

    </div>
  )
}

function App() {

  return (
    <BrowserRouter>

      <div className="flex min-h-screen bg-[#080c14] text-slate-100">

        <Sidebar />

        <div className="flex-1 min-w-0">

          <Header />

          <main className="p-6">

            <Routes>

              <Route path="/" element={<Dashboard />} />

              <Route path="/threats" element={<Threats />} />

              <Route path="*" element={<PendingModule />} />

            </Routes>

          </main>

        </div>

      </div>

    </BrowserRouter>
  )
}

export default App