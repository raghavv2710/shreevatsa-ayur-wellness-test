'use client';

import { useParams } from 'next/navigation';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import AddToCart from '@/components/cart/AddToCart';

export default function ProductPage() {
  const params = useParams();
  const { id } = params;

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

          <div className="mt-8">
            <AddToCart product={product} />
          </div>

        </div>
      </div>
    </div>
  );
}
