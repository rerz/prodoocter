"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@prodoocter/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@prodoocter/components/ui/popover";
import { useCartStore } from "@prodoocter/lib/cart-store";
import CartItemComponent from "@prodoocter/components/cart-item";

export default function CartPopover() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { items, getTotalItems, getTotalPrice } = useCartStore();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const handleViewCart = () => {
    setOpen(false);
    router.push('/cart');
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">
          Cart ({totalItems})
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-sm">Shopping Cart</h3>
            {totalItems > 0 && (
              <span className="text-sm font-medium text-green-600">
                ${totalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          {items.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <div className="text-4xl mb-2">🛒</div>
              <p className="text-sm">Your cart is empty</p>
              <p className="text-xs mt-1">Add some products to get started!</p>
            </div>
          ) : (
            <>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <CartItemComponent key={item.product.id} item={item} />
                ))}
              </div>
              <div className="border-t pt-3">
                <Button className="w-full" onClick={handleViewCart}>
                  View Cart
                </Button>
              </div>
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}