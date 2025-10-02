'use client';

import { useParams } from 'next/navigation';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '@/lib/types';

export default function ProductPage() {
  const params = useParams();
  const { id } = params;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="font-headline text-4xl">Product not found</h1>
      </div>
    );
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === product.imageId);
  const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/product/800/600';

  const handleAddToCart = () => {
    addToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        imageId: product.imageId,
        imageHint: product.imageHint
      });
  };
  
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <Card className="overflow-hidden">
            <div className="relative aspect-square w-full">
              <Image
                src={imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                data-ai-hint={product.imageHint}
              />
            </div>
        </Card>
        
        <div className="flex flex-col justify-center">
          <h1 className="font-headline text-4xl lg:text-5xl font-bold text-primary">{product.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
          
          <div className="mt-8">
            <p className="text-4xl font-bold text-foreground">
              ₹{product.price.toFixed(2)}
            </p>
          </div>

          <Card className="mt-8 bg-card/50">
            <CardContent className="p-6 flex flex-col md:flex-row items-center gap-4">
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</Button>
                    <span className="text-xl font-bold w-12 text-center">{quantity}</span>
                    <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>+</Button>
                </div>
                <Button size="lg" className="w-full md:w-auto flex-1" onClick={handleAddToCart}>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart
                </Button>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
