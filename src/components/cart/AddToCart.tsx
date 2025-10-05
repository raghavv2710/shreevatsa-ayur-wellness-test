
'use client';

import { useCart } from '@/context/CartContext';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusIcon, MinusIcon, ShoppingCartIcon } from 'lucide-react';

export default function AddToCart({ product }: { product: Product & { imageId: string, imageHint: string } }) {
  const { cart, addToCart, updateQuantity, isInCart } = useCart();

  const cartItem = cart.find((item) => item.productId === product.id);

  if (isInCart(product.id) && cartItem) {
    return (
      <div className="flex items-center gap-2">
        <Button size="icon" variant="outline" onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}>
          <MinusIcon className="h-4 w-4" />
        </Button>
        <span className="font-bold">{cartItem.quantity}</span>
        <Button size="icon" variant="outline" onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}>
          <PlusIcon className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <Button onClick={() => addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      imageId: product.imageId,
      imageHint: product.imageHint
    })}>
      <ShoppingCartIcon className="mr-2 h-4 w-4" />
      Add to Cart
    </Button>
  );
}
