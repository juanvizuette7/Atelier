# Atelier del Sabor

Tienda interactiva de tablas de quesos y cajas gourmet.

## Requisitos

- Node.js 20 o superior
- npm

## Ejecutar en desarrollo

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Estructura

- `app/page.tsx`: bienvenida, selección de personaje, tienda y carrito.
- `app/globals.css`: sistema visual, tipografía, composición responsive y animaciones.
- `components/cheese-rain.tsx`: lluvia continua del mismo PNG de queso.
- `lib/products.ts`: catálogo y precios.
- `public/images/atelier/`: personajes, mascota y recursos de Atelier.
- `public/images/productos/`: fotografías provisionales recortadas del menú compartido.
- `design-reference/`: referencia visual entregada.

## Importante

- Los pagos en línea siguen desactivados. El carrito permite preparar el pedido y enviarlo por WhatsApp.
- Las fotografías de productos incluidas son recortes provisionales del menú general, no fotografías individuales nuevas.
- La tipografía decorativa utiliza Google Fonts (`Lobster Two` y `Nunito Sans`) con alternativas locales si el servicio no está disponible.
