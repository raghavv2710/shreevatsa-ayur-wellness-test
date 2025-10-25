
'use client';

import AddToCart from '@/components/cart/AddToCart';
import { products } from '@/lib/products';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === product.imageId);
  const imageUrl = placeholder?.imageUrl ?? `https://picsum.photos/seed/${product.id}/800/600`;

  return (
    <div className="container mx-auto py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="relative h-96 w-full">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="rounded-lg object-contain"
            data-ai-hint={product.imageHints}
          />
        </div>
        <div className="flex flex-col justify-center space-y-6">
          <h1 className="font-headline text-4xl">{product.name}</h1>
          <p className="text-2xl font-semibold">₹{product.price.toFixed(2)}</p>
          <p className="text-muted-foreground">{product.description}</p>
          <div className="w-fit">
            <AddToCart product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
