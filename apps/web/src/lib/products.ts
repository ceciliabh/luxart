export type Product = {
  slug: string;
  name: string;
  category: "Ropa" | "Calzado" | "Accesorios";
  price: number;
  image: string;
  gallery: string[];
  color: string;
  colorHex: string;
  sizes: string[];
  description: string;
  details: string[];
  badge?: string;
};

const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const products: Product[] = [
  {
    slug: "camisa-lino",
    name: "Camisa de lino",
    category: "Ropa",
    price: 699,
    image: photo("photo-1591047139829-d91aecb6caea"),
    gallery: [
      photo("photo-1591047139829-d91aecb6caea", 1400),
      photo("photo-1525507119028-ed4c629a60a3", 1000),
      photo("photo-1529139574466-a303027c1d8b", 1000),
    ],
    color: "Lino natural",
    colorHex: "#d8cbb8",
    sizes: ["XS", "S", "M", "L"],
    description: "Una camisa ligera y versátil, confeccionada para acompañar los días cálidos y las capas de entretiempo.",
    details: ["Lino y algodón de tacto suave", "Corte relajado", "Hecha para combinar, temporada tras temporada"],
    badge: "Favorito",
  },
  {
    slug: "bolso-everyday",
    name: "Bolso Everyday",
    category: "Accesorios",
    price: 899,
    image: photo("photo-1584917865442-de89df76afd3"),
    gallery: [
      photo("photo-1584917865442-de89df76afd3", 1400),
      photo("photo-1548036328-c9fa89d128fa", 1000),
      photo("photo-1590874103328-eac38a683ce7", 1000),
    ],
    color: "Cacao",
    colorHex: "#795b49",
    sizes: ["Única"],
    description: "Un bolso de líneas simples con el espacio justo para acompañarte de la mañana a la noche.",
    details: ["Exterior de acabado suave", "Compartimento principal amplio", "Correa ajustable"],
    badge: "Nuevo",
  },
  {
    slug: "sandalia-lia",
    name: "Sandalia Lia",
    category: "Calzado",
    price: 1290,
    image: photo("photo-1543163521-1bf539c55dd2"),
    gallery: [
      photo("photo-1543163521-1bf539c55dd2", 1400),
      photo("photo-1562273138-f46be4ebdf33", 1000),
      photo("photo-1603487742131-4160ec999306", 1000),
    ],
    color: "Arena",
    colorHex: "#c9aa87",
    sizes: ["23", "24", "25", "26", "27"],
    description: "Una silueta esencial, cómoda y fácil de llevar con vestidos ligeros o pantalones relajados.",
    details: ["Plantilla acolchada", "Suela flexible", "Talla regular"],
  },
  {
    slug: "vestido-brisa",
    name: "Vestido Brisa",
    category: "Ropa",
    price: 1190,
    image: photo("photo-1515886657613-9f3515b0c78f"),
    gallery: [
      photo("photo-1515886657613-9f3515b0c78f", 1400),
      photo("photo-1539109136881-3be0616acf4b", 1000),
      photo("photo-1529139574466-a303027c1d8b", 1000),
    ],
    color: "Oliva suave",
    colorHex: "#77745c",
    sizes: ["XS", "S", "M", "L"],
    description: "Un vestido de movimiento fluido y detalles sutiles que se adapta con naturalidad a cada plan.",
    details: ["Mezcla ligera de fibras naturales", "Cintura ajustable", "Lavar en ciclo delicado"],
    badge: "Edición nueva",
  },
  {
    slug: "pantalon-recto",
    name: "Pantalón recto",
    category: "Ropa",
    price: 849,
    image: photo("photo-1506629905607-d9a176c0e9b1"),
    gallery: [
      photo("photo-1506629905607-d9a176c0e9b1", 1400),
      photo("photo-1483985988355-763728e1935b", 1000),
      photo("photo-1525507119028-ed4c629a60a3", 1000),
    ],
    color: "Piedra",
    colorHex: "#c8b9a6",
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "El pantalón que resuelve el día: corte recto, cintura cómoda y una textura agradable al tacto.",
    details: ["Corte recto", "Cintura con trabillas", "Tela de caída natural"],
  },
  {
    slug: "bolso-nudo",
    name: "Bolso Nudo",
    category: "Accesorios",
    price: 990,
    image: photo("photo-1548036328-c9fa89d128fa"),
    gallery: [
      photo("photo-1548036328-c9fa89d128fa", 1400),
      photo("photo-1584917865442-de89df76afd3", 1000),
      photo("photo-1590874103328-eac38a683ce7", 1000),
    ],
    color: "Espresso",
    colorHex: "#4b382d",
    sizes: ["Única"],
    description: "Un accesorio de forma escultórica y tamaño cotidiano, pensado para sumar textura a lo esencial.",
    details: ["Cierre superior", "Interior forrado", "Correa para hombro"],
  },
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(price);
