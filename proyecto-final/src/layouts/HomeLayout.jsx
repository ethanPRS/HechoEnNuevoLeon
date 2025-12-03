import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import NavBarHome from "../components/NavBarHome";
import Footer from "../components/Footer";

function HomeLayout() {
  return (
    <>
      <Header/>
      <SearchBar/>
      <NavBarHome/>
      {/* Aquí se carga la página Home */}
      <Outlet/>   
      <Footer/>
    </>
  );
}

export default HomeLayout;
