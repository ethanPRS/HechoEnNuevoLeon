import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import NavBarCatalogo from "../components/NavBarCatalogo";
import Footer from "../components/Footer";

function CatalogoLayout() {
  return (
    <>
      <Header/>
      <SearchBar/>
      <NavBarCatalogo/>
      {/* Aquí se carga Catalogo.jsx */}
      <Outlet/>   
      <Footer/>
    </>
  );
}

export default CatalogoLayout;
