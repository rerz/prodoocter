# Prodoocter - Products for the average Consoomer

Small mock store app. 

## Running

With bun:

```
bun install
bun dev
```

Go to `https://localhost:3000`

## API Design

List of mock products is created once on startup using nextjs instrumentation, the products are stored in the global scope.

Since the list of products is small there is a single endpoint for retrieving all products: `product.getProducts`
This yields a list of products defined by this data model:

```
interface Product {
    id: string,
    name: string,
    price: number,
    categoryId: string,
    quantity: number,
    thumbnailUrl: string,
    imageUrl: string,
    highResImageUrl: string,
    description: string,
}
``` 

Three image urls for showing preview images (got sidetracked a bit).

For the filter menu there is an endpoint for retrieving all categories: `product.getCategories`
This yields a list of categories defined by their `id` and `name`.

State management on the frontend is done with zustand, there is one store for the currently loaded list of products and one for maintaining the cart.

## Assumptions & Tradeoffs

Since the number of products is small they are all loaded immediately with a single api call. For this reason all filtering and sorting is done on the client side. 

If the number of products was larger and there was a real data store attached, querying and sorting should probably be done on the backend and pagination or some infinite scrolling technique should be implemented on the frontend.

Shopping cart state is not persisted across reload, but across page navigation. Should probably be stored client side in the local storage and then be compared with the server on load to see if stuff became out of stock.