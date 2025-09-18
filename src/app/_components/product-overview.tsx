"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@prodoocter/components/ui/card";
import { Progress } from "@prodoocter/components/ui/progress";
import { Button } from "@prodoocter/components/ui/button";
import type { Product } from "@prodoocter/server/api/routers/product";
import { useCartStore } from "@prodoocter/lib/cart-store";
import { api } from "@prodoocter/trpc/react";
import { formatPrice } from "@prodoocter/lib/price-utils";

interface ProductOverviewProps {
    product: Product;
    onProductClick?: (product: Product) => void;
}

// Helper function to load an image and return a promise
const loadImage = (src: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(src);
        img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
        img.src = src;
    });
};

export default function ProductOverview({ product, onProductClick }: ProductOverviewProps) {
    const router = useRouter();
    const addItem = useCartStore((state) => state.addItem);

    // Fetch categories and find the current product's category name
    const { data: categories = [] } = api.product.getCategories.useQuery();
    const categoryName = categories.find(cat => cat.id === product.categoryId)?.name || `Category ${product.categoryId}`;

    // Use React Query to manage image loading state
    const { data: loadedImageUrl, isLoading: imageLoading, isError: imageError } = useQuery({
        queryKey: ['image', product.imageUrl],
        queryFn: () => loadImage(product.imageUrl),
        staleTime: Infinity, // Images don't change, so cache forever
        retry: 1, // Only retry once for failed images
    });

    const handleClick = () => {
        onProductClick?.(product);
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card click when clicking add to cart
        addItem(product);
    };

    const handleCategoryClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card click when clicking category
        router.push(`/?category=${product.categoryId}`);
    };

    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
            <div 
                className="aspect-square bg-gray-100 flex items-center justify-center p-4 cursor-pointer relative"
                onClick={handleClick}
            >
                {/* Blurred tiny thumbnail background */}
                <img
                    src={product.thumbnailUrl}
                    alt={product.name}
                    className={`absolute inset-0 w-full h-full object-contain blur-sm transition-opacity duration-200 p-4 ${
                        imageLoading ? 'opacity-60' : 'opacity-0'
                    }`}
                />
                
                {imageLoading && (
                    <div className="absolute inset-4 flex flex-col items-center justify-center space-y-2 z-10">
                        <Progress className="w-16" indeterminate />
                    </div>
                )}
                {imageError ? (
                    <div className="text-center text-muted-foreground z-10 relative">
                        <div className="text-2xl mb-1">📷</div>
                        <div className="text-xs">Image unavailable</div>
                    </div>
                ) : (
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className={`w-full h-full object-contain transition-opacity duration-200 relative z-10 ${
                            imageLoading ? 'opacity-0' : 'opacity-100'
                        }`}
                    />
                )}
            </div>
            <CardHeader className="flex-grow">
                <p 
                    className="text-xs text-gray-500 mb-1 cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={handleCategoryClick}
                >
                    {categoryName}
                </p>
                <CardTitle 
                    className="text-lg cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={handleClick}
                >
                    {product.name}
                </CardTitle>
            </CardHeader>
            <CardContent className="mt-auto">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-2xl font-bold text-green-600">
                        {formatPrice(product.price)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                        {product.quantity} in stock
                    </span>
                </div>
                <div className="flex justify-end">
                    <Button 
                        size="sm"
                        onClick={handleAddToCart}
                        disabled={product.quantity === 0}
                        className="h-7"
                    >
                        Add to Cart
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}