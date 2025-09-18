"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@prodoocter/components/ui/button";
import { Progress } from "@prodoocter/components/ui/progress";
import type { Product } from "@prodoocter/server/api/routers/product";
import { useCartStore } from "@prodoocter/lib/cart-store";
import { formatPrice } from "@prodoocter/lib/price-utils";

interface ProductDetailProps {
    product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
    const [imageLoading, setImageLoading] = useState(true);
    const [imageError, setImageError] = useState(false);
    const imgRef = useRef<HTMLImageElement>(null);
    const addItem = useCartStore((state) => state.addItem);

    useEffect(() => {
        const img = imgRef.current;
        if (img && img.complete && img.naturalWidth > 0) {
            setImageLoading(false);
        }
    }, [product.highResImageUrl]);

    const handleImageLoad = () => {
        setImageLoading(false);
    };

    const handleImageError = () => {
        setImageLoading(false);
        setImageError(true);
    };

    return (
        <div className="text-white relative">
            <div className="fixed inset-0 bg-gradient-to-b from-[#2e026d] to-[#15162c] -z-10"></div>
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="bg-white/95 backdrop-blur-sm border border-white/20 shadow-lg rounded-lg p-6 text-gray-900">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        {/* Left side - Large image */}
                        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center p-8 relative">
                            {/* Blurred low-res background image */}
                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                className={`absolute inset-0 w-full h-full object-contain blur-sm transition-opacity duration-300 p-8 ${
                                    imageLoading ? 'opacity-60' : 'opacity-0'
                                }`}
                            />
                            
                            {imageLoading && (
                                <div className="absolute inset-8 flex flex-col items-center justify-center space-y-4 z-10">
                                    <Progress className="w-24" indeterminate />
                                </div>
                            )}
                            
                            {imageError ? (
                                <div className="text-center text-muted-foreground z-10 relative">
                                    <div className="text-4xl mb-2">📷</div>
                                    <div className="text-sm">High-resolution image unavailable</div>
                                </div>
                            ) : (
                                <img
                                    ref={imgRef}
                                    src={product.highResImageUrl}
                                    alt={product.name}
                                    className={`w-full h-full object-contain transition-opacity duration-300 relative z-10 ${
                                        imageLoading ? 'opacity-0' : 'opacity-100'
                                    }`}
                                    onLoad={handleImageLoad}
                                    onError={handleImageError}
                                />
                            )}
                        </div>

                        {/* Right side - Product info */}
                        <div className="flex flex-col justify-center space-y-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                    {product.name}
                                </h1>
                                <p className="text-sm text-muted-foreground uppercase tracking-wide">
                                    Category ID: {product.categoryId}
                                </p>
                            </div>

                            <div className="text-4xl font-bold text-green-600">
                                {formatPrice(product.price)}
                            </div>

                            <div className="text-lg text-muted-foreground">
                                <span className="font-medium">{product.quantity}</span> in stock
                            </div>

                            <Button 
                                onClick={() => addItem(product)}
                                disabled={product.quantity === 0}
                                className="w-full lg:w-auto"
                            >
                                Add to Cart
                            </Button>
                        </div>
                    </div>

                    {/* Product description */}
                    <div className="border-t pt-8">
                        <h2 className="text-2xl font-semibold mb-4">Product Description</h2>
                        <div className="h-32 overflow-y-auto">
                            <p className="text-gray-700 leading-relaxed">
                                {product.description || "No description available for this product."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}