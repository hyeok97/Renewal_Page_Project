import HomePage from './pages/home/HomePage'
import EhseightHome from './pages/project/01.eh_seight/EhseightHome'
import CampingHome from './pages/project/02.camping/CampingHome'

function App() {
  const path = window.location.pathname
  const ehseightPath = `${import.meta.env.BASE_URL}ehseight`
  const campingPath = `${import.meta.env.BASE_URL}camping`

  if (path === ehseightPath || path.startsWith(`${ehseightPath}/`)) {
    return <EhseightHome />
  }
  if (path === campingPath || path.startsWith(`${campingPath}/`)) {
    return <CampingHome />
  }
  return <HomePage />
}

export default App
