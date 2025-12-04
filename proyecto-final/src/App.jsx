import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeLayout from "./layouts/HomeLayout";
import CatalogoLayout from "./layouts/CatalogoLayout";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import EmprendedorLayout from "./layouts/EmprendedorLayout";
import Emprendedor from "./pages/Emprendedor";

//Hacer product card para home
//Hacer home.jsx 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}
        <Route element={<HomeLayout/>}>
          <Route path="/" element={<Home/>}/>
        </Route>

        {/* CATALOGO */}
        <Route element={<CatalogoLayout/>}>
          <Route path="/catalogo" element={<Catalogo/>} />
        </Route>

        {/* EMPRENDEDOR */}
        <Route element={<EmprendedorLayout/>}>
          <Route path="/emprendedor" element={<Emprendedor/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
