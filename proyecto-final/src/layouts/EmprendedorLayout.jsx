import { Outlet } from "react-router-dom";
import Header from "../components/Header";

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
