import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";

function EmprendedorLayout() {
  return (
    <>
      <Header/>
      {/* Aquí se carga la página Emprendedor */}
      <Outlet/>   
    </>
  );
}

export default EmprendedorLayout;
