"use client";

import { useCartStore } from "@prodoocter/lib/cart-store";
import CartItemComponent from "@prodoocter/components/cart-item";
import { Button } from "@prodoocter/components/ui/button";
import { api } from "@prodoocter/trpc/react";
import { useState } from "react";

export default function CartDetail() {
    const { items, getTotalItems, getTotalPrice, clearCart } = useCartStore();
    const totalItems = getTotalItems();
    const totalPrice = getTotalPrice();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    
    const checkoutMutation = api.product.checkout.useMutation({
        onSuccess: () => {
            clearCart();
            setIsCheckingOut(false);
            alert('Checkout completed successfully!');
        },
        onError: (error) => {
            setIsCheckingOut(false);
            alert(`Checkout failed: ${error.message}`);
        }
    });

    const handleCheckout = () => {
        if (items.length === 0) return;
        
        setIsCheckingOut(true);
        const checkoutItems = items.map(item => ({
            productId: item.product.id,
            quantity: item.quantity
        }));
        
        checkoutMutation.mutate(checkoutItems);
    };

    return (
        <div className="text-white relative">
            <div className="fixed inset-0 bg-gradient-to-b from-[#2e026d] to-[#15162c] -z-10"></div>
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="bg-white/95 backdrop-blur-sm border border-white/20 shadow-lg rounded-lg p-6 text-gray-900">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold">Shopping Cart</h1>
                            {totalItems > 0 && (
                                <span className="text-xl font-medium text-green-600">
                                    ${totalPrice.toFixed(2)}
                                </span>
                            )}
                        </div>
                        
                        {items.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                <div className="text-6xl mb-4">🛒</div>
                                <h2 className="text-xl font-medium mb-2">Your cart is empty</h2>
                                <p className="text-sm">Add some products to get started!</p>
                            </div>
                        ) : (
                            <>
                                <div className="space-y-3">
                                    {items.map((item) => (
                                        <CartItemComponent key={item.product.id} item={item} />
                                    ))}
                                </div>
                                <div className="border-t pt-4 mt-4">
                                    <Button 
                                        className="w-full" 
                                        size="lg"
                                        onClick={handleCheckout}
                                        disabled={isCheckingOut}
                                    >
                                        {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                                    </Button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}