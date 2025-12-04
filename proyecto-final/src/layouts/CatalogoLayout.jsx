import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import NavBarCatalogo from "../components/NavBarCatalogo";
import Footer from "../components/Footer";

function CatalogoLayout() {
  return (
    <>
      <Header/>
      <NavBarCatalogo/>
      {/* Aquí se carga Catalogo */}
      <Outlet/>   
      <Footer/>
    </>
  );
}

export default CatalogoLayout;
