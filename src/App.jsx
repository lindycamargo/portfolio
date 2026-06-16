import { BrowserRouter, Routes, Route } from 'react-router';
import Inicio from './paginas/Inicio/Inicio'
import SobreMim from './paginas/SobreMim/SobreMim'
import './App.css'
import Menu from './Componentes/Menu/Menu';
import PaginaPadrao from './Componentes/PaginaPadrao/PaginaPadrao';

console.log(window.location);

const App = () => {
  return(
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path='/' element={<PaginaPadrao />}>
          <Route path='' element={<Inicio />} />
          <Route path="sobremim" element={<SobreMim />} />
        </Route>
        <Route path="*" element={<div>404 - Página não encontrada</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App