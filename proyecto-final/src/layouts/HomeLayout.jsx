import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import NavBarHome from "../components/NavBarHome";
import Footer from "../components/Footer";
import HechoEnNuevoLeon from "../components/HechoEnNuevoLeon";

function HomeLayout() {
  return (
    <>
      <Header/>
      <HechoEnNuevoLeon/>
      <NavBarHome/>
      {/* Aquí se carga la página Home */}
      <Outlet/>   
      <Footer/>
    </>
  );
}

export default HomeLayout;
