import { Link } from "react-router-dom";
import "../css/ProductCard.css";

function ProductCard({ imagen, titulo, precio, tipo, descripcion }) {
  return (
    <div className="product-card">
      <Link to="/emprendedor">
        <img src={imagen} alt={titulo} />

        <h4>{titulo}</h4>

        <div className="product-info">
          <span>{tipo}</span>
          <span className="divider">|</span>
          <span className="price">${precio}</span>
        </div>

        <p className="product-description">{descripcion}</p>
      </Link>
    </div>
  );
}

export default ProductCard;
