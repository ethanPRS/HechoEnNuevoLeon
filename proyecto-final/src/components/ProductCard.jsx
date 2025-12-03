import { Link } from "react-router-dom";
import "../css/ProductCard.css";


function ProductCard({ imagen, titulo, precio, tipo, descripcion }) {
  return (
    <div className="product-card">
      {/* Cambiar a LINK de java  */}
      <Link to={"/emprendedor"}>
        {/* Recibe Imagen */}
        <img src={imagen} alt={titulo} />
        <h4>{titulo}</h4>

        {/* Recibe Tipo */}
        <div className="product-info">
          <span>{tipo}</span> 
          <span className="divider">|</span> 
          
          {/* Recibe Precio */}
          <span className="price">${precio}</span>
        </div>

        {/* Recibe Descripcion */}
        <p className="product-description">{descripcion}</p>
      </Link> 
    </div>
  );
}

export default ProductCard;