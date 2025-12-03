import { Link } from "react-router-dom";
import "../css/NavBarHome.css"

function NavBarHome(){
    return(
        <>
        <div className="categories">
            <h2>Categorias</h2>
            <div className="category-grid">
                <Link to={"/catalogo#despensa"} className="category-card"> 
                    <div className="card-image-placeholder">
                        <img src="/Icons/apple-basket.png" alt="manzanas en una canasta"/>
                    </div>
                    <span className="card-label">Despensa Y Alimentos</span>
                </Link>
                <Link to={"/catalogo#cuidado"} className="category-card"> 
                    <div className="card-image-placeholder">
                        <img src="/Icons/home.png" alt="casa animada en 3d"/>
                    </div>
                    <span className="card-label">Cuidado Y Hogar</span>
                </Link>
                <Link to={"/catalogo#bebidas"} className="category-card">
                    <div className="card-image-placeholder">
                        <img src="/Icons/orange-juice.png" alt="bebida de naranja con popote y pedazo de naranja"/> 
                    </div>
                    <span className="card-label">Bebidas Y Licores</span>
                </Link>
                <Link to={"/catalogo#moda"} className="category-card">
                    <div className="card-image-placeholder">
                        <img src="/Icons/short-hair-man-with-bucket-hat.png"/>
                    </div>
                    <span className="card-label">Moda Y Accesorios</span>
                </Link>
            </div>
        </div>
        </>
    );
}

export default NavBarHome;