import ProductCard from "../components/ProductCard";
import "../css/Home.css"

function Home(){
    const productosRecientes = [
  {
    titulo: "Salsa Macha NL",
    imagen: "/Images/salsas-y-condimentos-1.jpeg",
    tipo: "Picante Artesanal",
    precio: 85,
    descripcion: "Salsa de chiles secos con aceite de oliva, hecha en Nuevo León."
  },
  {
    titulo: "Glorias de Linares",
    imagen: "/Images/dulces-snacks-1.jpeg",
    tipo: "Dulce Tradicional",
    precio: 50,
    descripcion: "Deliciosas glorias de leche y nuez, orgullo del sur de NL."
  },
  {
    titulo: "Miel de Abeja Natural",
    imagen: "/Images/conservas-y-mieles-1.jpeg",
    tipo: "Orgánica",
    precio: 90,
    descripcion: "Recolectada en apiarios locales del estado de Nuevo León."
  },
  {
    titulo: "Frijoles con Veneno",
    imagen: "/Images/alimentos-preparados-2.jpeg",
    tipo: "Platillo Típico",
    precio: 85,
    descripcion: "Frijoles refritos con chorizo y tocino, sabor 100% regio."
  },
  {
    titulo: "Jabón Artesanal",
    imagen: "/Images/cuidado-personal-1.jpeg",
    tipo: "Natural Y Ecológico",
    precio: 55,
    descripcion: "Elaborado con ingredientes naturales como avena, miel y lavanda."
  },
  {
    titulo: "Café de Altura NL",
    imagen: "/Images/cafe-te-1.jpeg",
    tipo: "Tostado Artesanal",
    precio: 180,
    descripcion: "Café arábica cultivado en zonas altas de Nuevo León, con aroma intenso."
  }
];

    return (
    <section className="home-container">
      <h2>Productos Recientes</h2>
      <div className="recent-products-grid">
        {productosRecientes.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}

export default Home;