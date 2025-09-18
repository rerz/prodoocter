"use client";

import { useEffect } from "react";
import { useProductsStore } from "@prodoocter/lib/products-store";
import type { Product } from "@prodoocter/server/api/routers/product";

interface ProductsStoreInitializerProps {
  products: Product[];
}

export default function ProductsStoreInitializer({ products }: ProductsStoreInitializerProps) {
  const setAllProducts = useProductsStore((state) => state.setAllProducts);

  useEffect(() => {
    setAllProducts(products);
  }, [products, setAllProducts]);

  return null;
}