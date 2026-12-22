export type Product = {
  id: string;
  name: string;
  price: number;
  serves?: string;
  description: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "tabla-redonda",
    name: "Tabla redonda",
    serves: "Para 2 personas",
    price: 55_000,
    description: "Quesos, jamón, salami, uvas y galletas.",
    image: "/images/productos/tabla-redonda.webp",
  },
  {
    id: "tabla-rectangular",
    name: "Tabla rectangular familiar",
    serves: "Para 6 personas",
    price: 130_000,
    description: "Más quesos, charcutería, frutos y mermelada.",
    image: "/images/productos/tabla-rectangular-familiar.webp",
  },
  {
    id: "caja-personal",
    name: "Caja personal",
    serves: "Para 2 personas",
    price: 65_000,
    description: "Selección romántica, quesos, frutos secos y fresas.",
    image: "/images/productos/caja-personal.webp",
  },
  {
    id: "caja-regalo",
    name: "Caja regalo",
    serves: "Para 4 personas",
    price: 95_000,
    description: "Quesos surtidos, frutos, chocolates y mermelada.",
    image: "/images/productos/caja-regalo.webp",
  },
  {
    id: "tabla-premium",
    name: "Tabla premium dorada",
    serves: "Para 8 personas",
    price: 180_000,
    description: "Selección premium, vino, frutos secos y decoración navideña.",
    image: "/images/productos/tabla-premium-dorada.webp",
  },
  {
    id: "tabla-mini",
    name: "Tabla mini personal",
    serves: "Para 1 persona",
    price: 35_000,
    description: "Mini porción, quesos, jamón, galletas y uvas.",
    image: "/images/productos/tabla-mini-personal.webp",
  },
];

export const formatCOP = (value: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
