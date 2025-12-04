import { Link } from "react-router-dom";
import "../css/Emprendedor.css";
import BackButton from "../components/BackButton";

function Emprendedor() {
  return (
    <main className="emp-main">

      {/* Topbar */}
      <section className="emp-topbar">
        <BackButton/>

        <h2 className="emp-topbar__title">Detalles</h2>
      </section>

      {/* Imagen Principal */}
      <figure className="emp-mainImage">
        <img
          src="/Images/chilito-pikin-emprendedor.png"
          alt="Producto destacado del emprendedor"
        />
      </figure>

      {/* Encabezado del emprendedor */}
      <div className="emp-info">
        <header className="emp-info__header">
          <h1 className="emp-info__name">Chilito Pikín</h1>
          <p className="emp-info__subtitle">Emprendedor</p>
        </header>

        {/* Descripción */}
        <section className="emp-description">
          <h2 className="emp-description__title">Descripción</h2>
          <p className="emp-description__text">
            Chilito Pikín nació en San Nicolás de los Garza, Nuevo León, con la idea de rescatar
            la esencia del sabor mexicano desde el barrio hasta la mesa.
            <a href="#" className="emp-description__more"> Leer Más</a>
          </p>
        </section>
      </div>

      {/* Productos */}
      <section className="emp-products">
        <h2 className="emp-products__title">Productos</h2>

        <ul className="emp-products__list">
          <li className="emp-products__item">
            <div className="emp-products__thumb">
              <img src="/Images/salsa-roja.png" alt="" />
            </div>
            <span className="emp-products__name">Doña Macha</span>
            <span className="emp-products__price">$ 75</span>
          </li>

          <li className="emp-products__item">
            <div className="emp-products__thumb">
              <img src="/Images/Salsa-Verde.jpg" alt="" />
            </div>
            <span className="emp-products__name">La Compita</span>
            <span className="emp-products__price">$ 55</span>
          </li>

          <li className="emp-products__item">
            <div className="emp-products__thumb">
              <img src="/Images/Salsa-tatemada.png" alt="" />
            </div>
            <span className="emp-products__name">La Mashi Salsa</span>
            <span className="emp-products__price">$ 75</span>
          </li>
        </ul>
      </section>

      {/* Redes Sociales */}
      <section className="emp-social">
        <h2 className="emp-social__title">Redes Sociales</h2>

        <div className="emp-social__row">
          <button className="emp-social__btn">
            <img src="/Icons/instagram.svg" alt="Instagram" />
          </button>
          <button className="emp-social__btn">
            <img src="/Icons/Facebook.svg" alt="Facebook" />
          </button>
          <button className="emp-social__btn">
            <img src="/Icons/mail.svg" alt="Correo" />
          </button>
        </div>
      </section>

      {/* CTA Footer */}
      <div className="emp-cta">
        <button className="emp-cta__button" type="button">Contáctanos</button>
      </div>

    </main>
  );
}

export default Emprendedor;
