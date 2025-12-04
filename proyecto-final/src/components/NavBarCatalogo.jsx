import "../css/NavBarCatalogo.css";

function NavBarCatalogo() {
  return (
    <nav className="catalogoNav">
      <ul className="catalogoNav__list">
        <li><a href="#despensa" className="catalogoNav__link">Despensa y Alimentos</a></li>
        <li><a href="#cuidado" className="catalogoNav__link">Cuidado y Hogar</a></li>
        <li><a href="#bebidas" className="catalogoNav__link">Bebidas y Licores</a></li>
        <li><a href="#moda" className="catalogoNav__link">Moda y Accesorios</a></li>
      </ul>
    </nav>
  );
}

export default NavBarCatalogo;
