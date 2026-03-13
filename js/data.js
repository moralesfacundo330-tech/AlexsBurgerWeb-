/* ===============================
   DATA.JS – Alex’S Burger
   Productos, categorías e imágenes
   =============================== */

const PRODUCTS = [
  /* SANDWICHES */
  {
    id: "sandwich-comun",
    nombre: "Sándwich común",
    categoria: "sandwiches",
    descripcion: "Pan y relleno clásico",
    precio: 100,
    imagen: "img/productos/sandwiches/sandwich-comun.jpg"
  },
  {
    id: "sandwich-mozzarella",
    nombre: "Sándwich con mozzarella",
    categoria: "sandwiches",
    descripcion: "Pan y mozzarella",
    precio: 120,
    imagen: "img/productos/sandwiches/sandwich-mozzarella.jpg"
  },
  {
    id: "sandwich-panceta",
    nombre: "Sándwich con panceta",
    categoria: "sandwiches",
    descripcion: "Pan y panceta",
    precio: 150,
    imagen: "img/productos/sandwiches/sandwich-panceta.jpg"
  },

  /* PANCHOS */
  {
    id: "pancho-comun",
    nombre: "Pancho común",
    categoria: "panchos",
    descripcion: "Pan, pancho, ketchup, mayonesa y mostaza",
    precio: 50,
    imagen: "img/productos/panchos/pancho-comun.jpg"
  },
  {
    id: "pancho-mozzarella",
    nombre: "Pancho con mozzarella",
    categoria: "panchos",
    descripcion: "Pan, mozzarella y salsas",
    precio: 70,
    imagen: "img/productos/panchos/pancho-mozzarella.jpg"
  },
  {
    id: "pancho-panceta-mozzarella",
    nombre: "Pancho con panceta y mozzarella",
    categoria: "panchos",
    descripcion: "Pan, panceta, mozzarella y salsas",
    precio: 100,
    imagen: "img/productos/panchos/pancho-panceta-mozzarella.jpg"
  },

  /* HAMBURGUESAS */
  {
    id: "alex-burger-comun",
    nombre: "Alex’S Burger común",
    categoria: "hamburguesas",
    descripcion: "Pan con sésamo, carne, paleta y queso",
    precio: 40,
    imagen: "img/productos/hamburguesas/alex-burger-comun.jpg"
  },
  {
    id: "alex-burger-completa",
    nombre: "Alex’S Burger completa",
    categoria: "hamburguesas",
    descripcion: "Carne, huevo, queso, lechuga y tomate",
    precio: 50,
    imagen: "img/productos/hamburguesas/alex-burger-completa.jpg"
  },
  {
    id: "alex-burger-doble",
    nombre: "Alex’S Burger doble carne",
    categoria: "hamburguesas",
    descripcion: "Doble carne, huevo, queso, lechuga y tomate",
    precio: 70,
    imagen: "img/productos/hamburguesas/alex-burger-doble.jpg"
  },
  {
    id: "alex-burger-cheddar",
    nombre: "Alex’S Burger cheddar",
    categoria: "hamburguesas",
    descripcion: "Carne, huevo, cheddar, tomate y lechuga",
    precio: 80,
    imagen: "img/productos/hamburguesas/alex-burger-cheddar.jpg"
  },
  {
    id: "alex-burger-panceta",
    nombre: "Alex’S Burger panceta",
    categoria: "hamburguesas",
    descripcion: "Carne, huevo, panceta, cheddar",
    precio: 90,
    imagen: "img/productos/hamburguesas/alex-burger-panceta.jpg"
  },
  {
    id: "alex-burger-casera",
    nombre: "Alex’S Burger casera",
    categoria: "hamburguesas",
    descripcion: "Carne, huevo, panceta, cheddar, cebolla",
    precio: 120,
    imagen: "img/productos/hamburguesas/alex-burger-casera.jpg"
  },
  {
    id: "alex-burger-casera-doble",
    nombre: "Alex’S Burger casera doble",
    categoria: "hamburguesas",
    descripcion: "Doble carne, huevo, panceta, cheddar",
    precio: 160,
    imagen: "img/productos/hamburguesas/alex-burger-casera-doble.jpg"
  },

  /* CHIVITOS */
  {
    id: "chivito-comun",
    nombre: "Chivito común",
    categoria: "chivitos",
    descripcion: "Carne picada, huevo, lechuga, tomate y queso",
    precio: 120,
    imagen: "img/productos/chivitos/chivito-comun.jpg"
  },
  {
    id: "chivito-completo",
    nombre: "Chivito completo",
    categoria: "chivitos",
    descripcion: "Carne, huevo, verduras, queso y panceta",
    precio: 140,
    imagen: "img/productos/chivitos/chivito-completo.jpg"
  },
  {
    id: "chivito-churrasco",
    nombre: "Chivito de churrasco",
    categoria: "chivitos",
    descripcion: "Churrasco, huevo, verduras y panceta",
    precio: 200,
    imagen: "img/productos/chivitos/chivito-churrasco.jpg"
  },
  {
    id: "chivito-lomo",
    nombre: "Chivito de lomo",
    categoria: "chivitos",
    descripcion: "Lomo, huevo, verduras y panceta",
    precio: 240,
    imagen: "img/productos/chivitos/chivito-lomo.jpg"
  },
  {
    id: "chivito-plato-nalga",
    nombre: "Chivito al plato (nalga)",
    categoria: "chivitos",
    descripcion: "Nalga con fritas y guarnición",
    precio: 250,
    imagen: "img/productos/chivitos/chivito-plato-nalga.jpg"
  },
  {
    id: "chivito-plato-lomo",
    nombre: "Chivito al plato (lomo)",
    categoria: "chivitos",
    descripcion: "Lomo con fritas y guarnición",
    precio: 300,
    imagen: "img/productos/chivitos/chivito-plato-lomo.jpg"
  },

  /* PAPAS */
  {
    id: "papas-chicas",
    nombre: "Papas fritas chicas",
    categoria: "papas",
    descripcion: "Porción chica",
    precio: 60,
    imagen: "img/productos/papas/papas-chicas.jpg"
  },
  {
    id: "papas-medianas",
    nombre: "Papas fritas medianas",
    categoria: "papas",
    descripcion: "Porción mediana",
    precio: 80,
    imagen: "img/productos/papas/papas-medianas.jpg"
  },
  {
    id: "papas-grandes",
    nombre: "Papas fritas grandes",
    categoria: "papas",
    descripcion: "Porción grande",
    precio: 100,
    imagen: "img/productos/papas/papas-grandes.jpg"
  },
  {
    id: "papas-cheddar-panceta",
    nombre: "Papas con cheddar y panceta",
    categoria: "papas",
    descripcion: "Papas, cheddar y panceta",
    precio: 250,
    imagen: "img/productos/papas/papas-cheddar-panceta.jpg"
  },

  /* BEBIDAS NO ALCOHOLICAS */
  {
    id: "refresco-2l-uru",
    nombre: "Refresco uruguayo 2L",
    categoria: "bebidas-no-alcoholicas",
    descripcion: "Botella 2 litros",
    precio: 110,
    imagen: "img/productos/bebidas-no-alcoholicas/refresco-2l-uru.jpg"
  },
  {
    id: "refresco-2l-bra",
    nombre: "Refresco brasilero 2L",
    categoria: "bebidas-no-alcoholicas",
    descripcion: "Botella 2 litros",
    precio: 90,
    imagen: "img/productos/bebidas-no-alcoholicas/refresco-2l-bra.jpg"
  },
  {
    id: "refresco-600ml",
    nombre: "Refresco 600ml",
    categoria: "bebidas-no-alcoholicas",
    descripcion: "Botella 600ml",
    precio: 50,
    imagen: "img/productos/bebidas-no-alcoholicas/refresco-600ml.jpg"
  },

  /* BEBIDAS ALCOHOLICAS */
  {
    id: "patricia-1l",
    nombre: "Patricia 1L",
    categoria: "bebidas-alcoholicas",
    descripcion: "Cerveza 1 litro",
    precio: 130,
    imagen: "img/productos/bebidas-alcoholicas/patricia-1l.jpg"
  },
  {
    id: "pilsen-1l",
    nombre: "Pilsen 1L",
    categoria: "bebidas-alcoholicas",
    descripcion: "Cerveza 1 litro",
    precio: 110,
    imagen: "img/productos/bebidas-alcoholicas/pilsen-1l.jpg"
  },
  {
    id: "nortena-1l",
    nombre: "Norteña 1L",
    categoria: "bebidas-alcoholicas",
    descripcion: "Cerveza 1 litro",
    precio: 110,
    imagen: "img/productos/bebidas-alcoholicas/nortena-1l.jpg"
  },
  {
    id: "corona-chica",
    nombre: "Corona chica",
    categoria: "bebidas-alcoholicas",
    descripcion: "Cerveza chica",
    precio: 60,
    imagen: "img/productos/bebidas-alcoholicas/corona-chica.jpg"
  },
  {
    id: "patricia-lata",
    nombre: "Patricia en lata",
    categoria: "bebidas-alcoholicas",
    descripcion: "Lata",
    precio: 85,
    imagen: "img/productos/bebidas-alcoholicas/patricia-lata.jpg"
  },
  {
    id: "nortena-lata",
    nombre: "Norteña en lata",
    categoria: "bebidas-alcoholicas",
    descripcion: "Lata",
    precio: 60,
    imagen: "img/productos/bebidas-alcoholicas/nortena-lata.jpg"
  },
  {
    id: "brahma-lata",
    nombre: "Brahma en lata",
    categoria: "bebidas-alcoholicas",
    descripcion: "Lata",
    precio: 50,
    imagen: "img/productos/bebidas-alcoholicas/brahma-lata.jpg"
  },
  {
    id: "kaiser-lata",
    nombre: "Kaiser en lata",
    categoria: "bebidas-alcoholicas",
    descripcion: "Lata",
    precio: 45,
    imagen: "img/productos/bebidas-alcoholicas/kaiser-lata.jpg"
  },
  {
    id: "pilsen-lata",
    nombre: "Pilsen en lata",
    categoria: "bebidas-alcoholicas",
    descripcion: "Lata",
    precio: 50,
    imagen: "img/productos/bebidas-alcoholicas/pilsen-lata.jpg"
  },
  {
    id: "vino-rosado",
    nombre: "Vino rosado",
    categoria: "bebidas-alcoholicas",
    descripcion: "Botella",
    precio: 120,
    imagen: "img/productos/bebidas-alcoholicas/vino-rosado.jpg"
  },
  {
    id: "vino-rosado-dulce",
    nombre: "Vino rosado dulce",
    categoria: "bebidas-alcoholicas",
    descripcion: "Botella",
    precio: 120,
    imagen: "img/productos/bebidas-alcoholicas/vino-rosado-dulce.jpg"
  },
  {
    id: "vino-tinto",
    nombre: "Vino tinto",
    categoria: "bebidas-alcoholicas",
    descripcion: "Botella",
    precio: 120,
    imagen: "img/productos/bebidas-alcoholicas/vino-tinto.jpg"
  }
];
