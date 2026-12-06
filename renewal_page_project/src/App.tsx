import HomePage from './pages/home/HomePage'
import EhseightHome from './pages/project/01.eh_seight/EhseightHome'

function App() {
  return window.location.pathname === '/ehseight' || window.location.pathname.startsWith('/ehseight/') ? <EhseightHome /> : <HomePage />
}

export default App
