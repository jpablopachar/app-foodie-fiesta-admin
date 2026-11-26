import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import { Route, Routes } from 'react-router-dom'
import LanguageSelector from './components/LanguageSelector'
import Sidebar from './components/Sidebar'
import Login from './components/Login'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import { ROUTES } from './constants/app'
import { useSession } from './hooks/useSession'

/** Compone la sesión, la navegación y las páginas del administrador. */
export default function App() {
  const [token, setToken] = useSession()
  return (
    <main>
      <ToastContainer />
      <LanguageSelector />
      {!token ? <Login setToken={setToken} /> : (
        <div className="bg-deep text-tertiary">
          <div className="mx-auto max-w-360 flex flex-col sm:flex-row">
            <Sidebar setToken={setToken} />
            <Routes>
              <Route path={ROUTES.ADD} element={<Add token={token} />} />
              <Route path={ROUTES.LIST} element={<List token={token} />} />
              <Route path={ROUTES.ORDERS} element={<Orders token={token} />} />
            </Routes>
          </div>
        </div>
      )}
    </main>
  )
}
