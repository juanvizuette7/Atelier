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
    id: "tabla-mini",
    name: "Personal",
    serves: "Para 1 persona",
    price: 35_000,
    description: "1 queso, 1 carne, 1 fruta, fruto seco y acompañamiento.",
    image: "/images/productos/tabla-mini-personal.webp",
  },
  {
    id: "tabla-redonda",
    name: "Tabla para 2 personas",
    serves: "Para 2 personas",
    price: 55_000,
    description: "1 queso, 1 carne, 1 fruta, fruto seco y 2 acompañamientos.",
    image: "/images/productos/tabla-redonda.webp",
  },
  {
    id: "caja-regalo",
    name: "Tabla para compartir",
    serves: "Para 2 a 4 personas",
    price: 95_000,
    description: "2 quesos, 2 carnes, 1 fruta, fruto seco y acompañamientos.",
    image: "/images/productos/caja-regalo.webp",
  },
  {
    id: "tabla-rectangular",
    name: "Tabla familiar",
    serves: "Para 4 a 6 personas",
    price: 130_000,
    description: "3 quesos, 2 carnes, 2 frutas, frutos secos y acompañamientos.",
    image: "/images/productos/tabla-rectangular-familiar.webp",
  },
  {
    id: "tabla-premium",
    name: "Tabla grande",
    serves: "Para 6 a 8 personas",
    price: 180_000,
    description: "4 quesos, 2 carnes, 3 frutas, frutos secos y acompañamientos.",
    image: "/images/productos/tabla-premium-dorada.webp",
  },
];

export const formatCOP = (value: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
