import { Link } from 'react-router-dom';
import "../css/Header.css";

function Header() {
  return (
    // Pega aquí tu HTML modificado (class -> className, a -> Link)
    <>
    <header className="site-header">
        <button className="header-hamburger-botton">
            <div className="logo-placeholder-hamburger">
                <img src="/Icons/hamburger.png" alt="Menú"/>
            </div>
        </button>
        <div className="logo-placeholder">
            <Link to="/">
                <img src="/Icons/logo-nl.png" alt="Logo Nuevo León"/>
            </Link>
        </div>
        <span className="site-name">nl.gob.mx</span>
    </header>
    </>  
  );
}

export default Header;