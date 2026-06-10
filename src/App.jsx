import './App.css'
import { useEffect , useState} from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Inicio from './pages/Inicio'
import Error from './pages/Error'
import Conversacion from './pages/Conversacion'

import Menu from './components/Menu'



function App() {
  const [mensajes, setMensajes] = useState([])

  return (
    <>
      <BrowserRouter>
        <Menu></Menu>

        <Routes>
          <Route path='/' element={   <Inicio m={mensajes} sm={setMensajes}/>   } />
          <Route path='/conversacion/:nombre' element={   <Conversacion/>   } />
          <Route path='*' element={   <Error/>   } />
        </Routes>

        <h1>dsaihdisauhdhiusadiu</h1>
      </BrowserRouter>
    </>
    
  )
}

export default App
