"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import ProductOverview from "./product-overview";
import ProductsHeader from "@prodoocter/components/products-header";
import { useProductsStore, type SortOption } from "@prodoocter/lib/products-store";
import type { Product } from "@prodoocter/server/api/routers/product";

interface ProductGridProps {
    products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { displayedProducts, setAllProducts, setSortOption, setFilters } = useProductsStore();

    // Initialize the store with products and URL params when component mounts
    useEffect(() => {
        setAllProducts(products);
        
        // Read params from URL
        const sortParam = searchParams.get('sort') as SortOption;
        const categoryParam = searchParams.get('category');
        const inStockParam = searchParams.get('inStock');
        
        const validSortOptions: SortOption[] = [
            'name-asc', 'name-desc', 'price-asc', 'price-desc', 'stock-asc', 'stock-desc'
        ];
        
        // Apply sort (either from URL or default)
        const sortToApply = (sortParam && validSortOptions.includes(sortParam)) ? sortParam : 'name-asc';
        setSortOption(sortToApply);
        
        // Apply filters
        setFilters({ 
            categories: categoryParam ? categoryParam.split(',') : [],
            priceRange: { min: 0, max: 100000 },
            inStockOnly: inStockParam === 'true'
        });
    }, [products, searchParams, setAllProducts, setSortOption, setFilters]);

    const handleProductClick = (product: Product) => {
        router.push(`/product/${product.id}`);
    };

    return (
        <div className="max-w-7xl mx-auto px-6 pb-2">
            <ProductsHeader />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayedProducts.map((product) => (
                    <ProductOverview 
                        key={product.id} 
                        product={product} 
                        onProductClick={handleProductClick}
                    />
                ))}
            </div>
        </div>
    );
}