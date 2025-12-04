import { Link } from 'react-router-dom';
import "../css/Header.css";

function Header() {
  return (
    <header className="site-header">
      <div className="logo-placeholder">
        <Link to="/">
          <img src="/Icons/logo-nl.png" alt="Logo Nuevo León"/>
        </Link>
      </div>

      <span className="site-name">nl.gob.mx</span>
    </header>
  );
}

export default Header;
