import HomePage from './pages/home/HomePage'
import EhseightHome from './pages/project/01.eh_seight/EhseightHome'

function App() {
  const projectPath = `${import.meta.env.BASE_URL}ehseight`
  return window.location.pathname === projectPath || window.location.pathname.startsWith(`${projectPath}/`) ? <EhseightHome /> : <HomePage />
}

export default App
