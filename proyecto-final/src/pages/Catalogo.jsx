import { useState } from "react";
import ProductCard from '../components/ProductCard';
import SearchBar from "../components/SearchBar";
import "../css/Catalogo.css";

function Catalogo() {
  const [search, setSearch] = useState("");
const categorias = [
  {
    nombre: "Despensa y Alimentos",
    id: "despensa",
    subcategorias: [
      {
        nombre: "Salsas y Condimentos",
        productos: [
          {
            titulo: "Salsa Macha NL",
            imagen: "Images/salsas-y-condimentos-1.jpeg",
            tipo: "Picante Artesanal",
            precio: 85,
            descripcion: "Salsa de chiles secos con aceite de oliva, hecha en Nuevo León."
          },
          {
            titulo: "Chimichurri Regio",
            imagen: "Images/salsas-y-condimentos-2.jpeg",
            tipo: "Hierbas Locales",
            precio: 70,
            descripcion: "Receta tradicional de chimichurri con toque norteño."
          },
          {
            titulo: "Salsa Verde Artesanal",
            imagen: "Images/Salsa-Verde.jpg",
            tipo: "Hecha En NL",
            precio: 60,
            descripcion: "Elaborada con tomatillo y chile serrano fresco."
          }
        ]
      },

      {
        nombre: "Dulces y Snacks",
        productos: [
          {
            titulo: "Glorias de Linares",
            imagen: "Images/dulces-snacks-1.jpeg",
            tipo: "Dulce Tradicional",
            precio: 50,
            descripcion: "Deliciosas glorias de leche y nuez, orgullo del sur de NL."
          },
          {
            titulo: "Palanquetas Artesanales",
            imagen: "Images/dulces-snacks-2.jpeg",
            tipo: "De Cacahuate",
            precio: 40,
            descripcion: "Crujientes, dulces y naturales, hechas con miel local."
          },
          {
            titulo: "Chilitos Dulces",
            imagen: "Images/dulces-snacks-3.jpeg",
            tipo: "Dulce Picante",
            precio: 45,
            descripcion: "Botana dulce y picante, perfecta para compartir."
          }
        ]
      },

      {
        nombre: "Conservas y Mieles",
        productos: [
          {
            titulo: "Miel de Abeja Natural",
            imagen: "Images/conservas-y-mieles-1.jpeg",
            tipo: "Orgánica",
            precio: 90,
            descripcion: "Recolectada en apiarios locales del estado de Nuevo León."
          },
          {
            titulo: "Mermelada Artesanal",
            imagen: "Images/conservas-y-mieles-2.jpeg",
            tipo: "De Frutas Locales",
            precio: 65,
            descripcion: "Hecha con frutas frescas y sin conservadores."
          },
          {
            titulo: "Nuez Caramelizada",
            imagen: "Images/conservas-y-mieles-3.jpeg",
            tipo: "Snack Gourmet",
            precio: 75,
            descripcion: "Crujiente y dulce, con un toque de miel y canela."
          }
        ]
      },

      {
        nombre: "Alimentos Preparados",
        productos: [
          {
            titulo: "Tamales Regios",
            imagen: "Images/alimentos-preparados-1.jpeg",
            tipo: "Hechos A Mano",
            precio: 100,
            descripcion: "Tamales tradicionales norteños rellenos de carne y chile rojo."
          },
          {
            titulo: "Frijoles con Veneno",
            imagen: "Images/alimentos-preparados-2.jpeg",
            tipo: "Platillo Típico",
            precio: 85,
            descripcion: "Frijoles refritos con chorizo y tocino, sabor 100% regio."
          },
          {
            titulo: "Empanadas NL",
            imagen: "Images/alimentos-preparados-3.jpeg",
            tipo: "Dulces O Saladas",
            precio: 60,
            descripcion: "Rellenas de cajeta, frijoles o carne deshebrada, receta regiomontana."
          }
        ]
      }
    ]
  },

  {
    nombre: "Cuidado y Hogar",
    id: "cuidado",
    subcategorias: [
      {
        nombre: "Cuidado Personal",
        productos: [
          {
            titulo: "Jabón Artesanal",
            imagen: "Images/cuidado-personal-1.jpeg",
            tipo: "Natural Y Ecológico",
            precio: 55,
            descripcion: "Elaborado con ingredientes naturales como avena, miel y lavanda."
          },
          {
            titulo: "Shampoo Orgánico NL",
            imagen: "Images/cuidado-personal-2.jpeg",
            tipo: "Sin Sulfatos",
            precio: 95,
            descripcion: "Fortalece el cabello con extractos de romero y sábila cultivados localmente."
          },
          {
            titulo: "Bálsamo Labial de Cera de Abeja",
            imagen: "Images/cuidado-personal-3.jpeg",
            tipo: "Hecho En NL",
            precio: 45,
            descripcion: "Hidratante natural hecho a mano con miel y aceites esenciales."
          }
        ]
      },

      {
        nombre: "Parrilla y Hogar",
        productos: [
          {
            titulo: "Sal de Mar con Especias",
            imagen: "Images/parrilla-hogar-1.jpeg",
            tipo: "Ideal Para Parrilladas",
            precio: 70,
            descripcion: "Mezcla gourmet de sal de mar, ajo, pimienta y hierbas de la región."
          },
          {
            titulo: "Utensilios de Madera NL",
            imagen: "Images/parrilla-hogar-2.jpeg",
            tipo: "Hechos A Mano",
            precio: 150,
            descripcion: "Espátulas y tablas de cocina talladas en madera local sustentable."
          },
          {
            titulo: "Velas Aromáticas Artesanales",
            imagen: "Images/parrilla-hogar-3.jpeg",
            tipo: "Aroma Natural",
            precio: 80,
            descripcion: "Velas de soya perfumadas con esencias naturales, ideales para el hogar."
          }
        ]
      }
    ]
  },

  {
    nombre: "Bebidas y Licores",
    id: "bebidas",
    subcategorias: [
      {
        nombre: "Licores y Destilados",
        productos: [
          {
            titulo: "Mezcal de Agave Azul",
            imagen: "Images/licores-destilados-1.jpeg",
            tipo: "100% Artesanal",
            precio: 350,
            descripcion: "Destilado tradicional con notas ahumadas, elaborado en la sierra de NL."
          },
          {
            titulo: "Licor de Nuez",
            imagen: "Images/licores-destilados-2.jpeg",
            tipo: "Dulce Y Aromático",
            precio: 220,
            descripcion: "Licor artesanal elaborado con nueces locales y toque de vainilla natural."
          },
          {
            titulo: "Ron Artesanal del Norte",
            imagen: "Images/licores-destilados-3.jpeg",
            tipo: "Hecho En NL",
            precio: 280,
            descripcion: "Ron con sabor suave y notas de caramelo y madera, añejado artesanalmente."
          }
        ]
      },

      {
        nombre: "Café, Tés e Infusiones",
        productos: [
          {
            titulo: "Café de Altura NL",
            imagen: "Images/cafe-te-1.jpeg",
            tipo: "Tostado Artesanal",
            precio: 180,
            descripcion: "Café arábica cultivado en zonas altas de Nuevo León, con aroma intenso."
          },
          {
            titulo: "Té de Hierbas Locales",
            imagen: "Images/cafe-te-2.jpeg",
            tipo: "Natural Y Relajante",
            precio: 90,
            descripcion: "Infusión de manzanilla, menta y flor de tila cultivadas de manera orgánica."
          },
          {
            titulo: "Infusión Frutal Artesanal",
            imagen: "Images/cafe-te-3.jpeg",
            tipo: "Sin Cafeína",
            precio: 85,
            descripcion: "Mezcla refrescante de frutas deshidratadas con aroma a hibisco y canela."
          }
        ]
      },

      {
        nombre: "Concentrados y Preparados",
        productos: [
          {
            titulo: "Concentrado de Jamaica",
            imagen: "Images/concentrados-preparados-1.jpeg",
            tipo: "Listo Para Diluir",
            precio: 65,
            descripcion: "Elaborado con flor de jamaica natural, ideal para bebidas frescas."
          },
          {
            titulo: "Jarabe de Limón y Menta",
            imagen: "Images/concentrados-preparados-2.jpeg",
            tipo: "Refrescante",
            precio: 75,
            descripcion: "Perfecto para cocteles o bebidas sin alcohol, hecho con ingredientes naturales."
          },
          {
            titulo: "Concentrado de Horchata Artesanal",
            imagen: "Images/concentrados-preparados-3.jpeg",
            tipo: "Hecho Con Arroz",
            precio: 80,
            descripcion: "Receta tradicional de horchata con un toque de canela y vainilla natural."
          }
        ]
      }
    ]
  },

  {
    nombre: "Moda y Accesorios",
    id: "moda",
    subcategorias: [
      {
        nombre: "Calzado",
        productos: [
          {
            titulo: "Botas Vaqueras Artesanales",
            imagen: "Images/botas-vaqueras.jpeg",
            tipo: "Piel Genuina",
            precio: 1800,
            descripcion: "Botas vaqueras elaboradas a mano con cuero natural y costuras reforzadas."
          },
          {
            titulo: "Zapatos de Piel NL",
            imagen: "Images/zapatos.jpeg",
            tipo: "Hechos En Monterrey",
            precio: 950,
            descripcion: "Diseño elegante y cómodo con materiales de alta calidad y suela duradera."
          }
        ]
      },

      {
        nombre: "Accesorios",
        productos: [
          {
            titulo: "Pulseras Artesanales",
            imagen: "Images/pulseras.jpeg",
            tipo: "Hechas A Mano",
            precio: 120,
            descripcion: "Pulseras tejidas con cuentas y materiales reciclados, únicas en cada diseño."
          },
          {
            titulo: "Collares Artesanales",
            imagen: "Images/collares.jpeg",
            tipo: "Materiales Naturales",
            precio: 160,
            descripcion: "Collares elaborados con piedras locales y diseños inspirados en la cultura regiomontana."
          }
        ]
      }
    ]
  }
];

/* ----------------------------------------------------
     1. Aplanamos todos los productos para poder filtrarlos
  ------------------------------------------------------*/
  const allProducts = categorias.flatMap(cat =>
    cat.subcategorias.flatMap(sub =>
      sub.productos.map(prod => ({ ...prod }))
    )
  );

  /* ------------------------------------------------------
     2. Hacemos el filtrado
  --------------------------------------------------------*/
  const filteredProducts = allProducts.filter(p =>
    p.titulo.toLowerCase().includes(search.toLowerCase()) ||
    p.tipo.toLowerCase().includes(search.toLowerCase()) ||
    p.descripcion.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <>
      <SearchBar onSearch={setSearch} />
      <main className="catalogo__main">
        {/* ------------------------------------------------------
            SI HAY PALABRA → SOLO MOSTRAR RESULTADOS
        -------------------------------------------------------*/}
        {search.length > 0 ? (
          <>
            <h2>Resultados</h2>

            {filteredProducts.length === 0 && (
              <p>No se encontraron productos.</p>
            )}

            <div className="catalogo__productList">
              {filteredProducts.map((producto, i) => (
                <ProductCard
                  key={i}
                  titulo={producto.titulo}
                  imagen={producto.imagen}
                  precio={producto.precio}
                  tipo={producto.tipo}
                  descripcion={producto.descripcion}
                />
              ))}
            </div>
          </>
        ) : (
          /* ------------------------------------------------------
              SI NO HAY BÚSQUEDA → MOSTRAR CATÁLOGO COMPLETO
          --------------------------------------------------------*/
          categorias.map((categoria) => (
            <section
              key={categoria.id}
              className="catalogo__category"
              id={categoria.id}
            >
              <h2>{categoria.nombre}</h2>

              {categoria.subcategorias.map((subcategoria, idx) => (
                <section key={idx} className="catalogo__subcategory">
                  <h3>{subcategoria.nombre}</h3>

                  <div className="catalogo__productList">
                    {subcategoria.productos.map((producto, i) => (
                      <ProductCard
                        key={i}
                        titulo={producto.titulo}
                        imagen={producto.imagen}
                        precio={producto.precio}
                        tipo={producto.tipo}
                        descripcion={producto.descripcion}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </section>
          ))
        )}
      </main>
    </>
  );
}

export default Catalogo;