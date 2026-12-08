# Suit Savvy

A demo storefront for suits and blazers, built with React. Browse by collection, pick a size, and manage a cart that persists between visits. No real orders are taken.

![Suit Savvy home page](docs/home.webp)

## Features

- **Collections**: women's and men's pages with sorting by price.
- **Product pages**: size selection that is required before adding to the cart, an inline confirmation, and related pieces.
- **Cart**: quantity steppers, line totals and an order summary, kept in `localStorage` through a React context.
- **Routing**: client-side routes for every page, with a not-found page for unknown products.

| Products | Product | Cart |
| --- | --- | --- |
| ![Women's collection](docs/products.webp) | ![Product page](docs/product.webp) | ![Cart](docs/cart.webp) |

## Built with

- React 18
- React Router
- Vite
- CSS Modules

## Getting started

```bash
npm install
npm run dev
```

## Credits

Product photos are from ZARA's online store and are used for demonstration only.
