"use client";

import { useRouter } from "next/navigation";
import { Button } from "@prodoocter/components/ui/button";
import { useCartStore, type CartItem } from "@prodoocter/lib/cart-store";
import { formatPrice } from "@prodoocter/lib/price-utils";

interface CartItemProps {
  item: CartItem;
}

export default function CartItemComponent({ item }: CartItemProps) {
  const router = useRouter();
  const { removeItem, updateQuantity } = useCartStore();

  const handleThumbnailClick = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  return (
    <div className="flex items-center space-x-3 p-3 border rounded">
      <div 
        className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded overflow-hidden flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
        onClick={() => handleThumbnailClick(item.product.id)}
      >
        {item.product.thumbnailUrl ? (
          <img
            src={item.product.thumbnailUrl}
            alt={item.product.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              console.log('Image failed to load:', item.product.thumbnailUrl);
              console.log('Full product:', item.product);
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
            onLoad={() => {
              console.log('Image loaded successfully:', item.product.thumbnailUrl);
            }}
          />
        ) : (
          <div className="text-gray-400 text-xs">📦</div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{item.product.name}</p>
        <p className="text-xs text-muted-foreground">{formatPrice(item.product.price)} each</p>
      </div>
      <div className="flex items-center space-x-1">
        <Button
          size="sm"
          variant="ghost"
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          className="h-6 w-6 p-0"
        >
          -
        </Button>
        <span className="text-xs min-w-[1rem] text-center">{item.quantity}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          disabled={item.quantity >= item.product.quantity}
          className="h-6 w-6 p-0"
        >
          +
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => removeItem(item.product.id)}
          className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
        >
          ×
        </Button>
      </div>
    </div>
  );
}