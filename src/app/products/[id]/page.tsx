
'use client';

import { useParams } from 'next/navigation';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import AddToCart from '@/components/cart/AddToCart';
import { Separator } from '@/components/ui/separator';
import { ShieldCheck, Truck, Lock } from 'lucide-react';
import type { Product } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function ProductPage() {
  const params = useParams();
  const { id } = params;

  const product = products.find((p) => p.slug === id);
  
  const [api, setApi] = useState<any>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) {
      return
    }
 
    setCurrent(api.selectedScrollSnap())
 
    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap())
    }

    api.on("select", handleSelect)
 
    return () => {
      api.off("select", handleSelect)
    }
  }, [api])


  if (!product) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="font-headline text-4xl">Product not found</h1>
      </div>
    );
  }

  const suggestedProducts = products.filter((p) => p.id !== product.id).slice(0, 4);

  const productImages = product.imageIds.map(imageId => {
    const placeholder = PlaceHolderImages.find((p) => p.id === imageId);
    return {
      id: imageId,
      url: placeholder?.imageUrl ?? 'https://picsum.photos/seed/product/800/600',
      hint: placeholder?.imageHint ?? 'product image'
    }
  })

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        <div className="flex flex-col gap-4">
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
              {productImages.map((img, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <div className="relative aspect-square w-full">
                      <Image
                        src={img.url}
                        alt={`${product.name} image ${index + 1}`}
                        fill
                        className="object-cover"
                        data-ai-hint={img.hint}
                      />
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
          <div className="flex justify-center gap-2">
            {productImages.map((img, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  "h-20 w-20 rounded-md overflow-hidden relative border-2 transition-colors",
                  current === index ? "border-primary" : "border-transparent"
                )}
              >
                <Image
                  src={img.url}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col justify-center">
          <h1 className="font-headline text-4xl lg:text-5xl font-bold text-primary">{product.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
          
          <div className="mt-8">
            <p className="text-4xl font-bold text-foreground">
              ₹{product.price.toFixed(2)}
            </p>
          </div>

          <div className="mt-8">
            <AddToCart product={{...product, imageId: product.imageIds[0], imageHint: product.imageHints[0]}} />
          </div>

          <div className="mt-8 space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-primary" />
                  <span>COD AVAILABLE</span>
              </div>
              <div className="flex items-center gap-3">
                  <Lock className="h-5 w-5 text-primary" />
                  <span>100% SECURE CHECKOUT</span>
              </div>
               <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <span>Your Information is Safe</span>
              </div>
          </div>
        </div>
      </div>

      <div className="mt-16 space-y-12">
        {product.longDescription && (
          <section>
            <h2 className="font-headline text-3xl font-semibold mb-4 text-primary">Description</h2>
            <div className="prose max-w-none text-muted-foreground">
              {product.longDescription.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </section>
        )}

        {product.additionalInfo && (
           <section>
            <h2 className="font-headline text-3xl font-semibold mb-4 text-primary">Key Benefits</h2>
             <div className="prose max-w-none text-muted-foreground">
                {product.additionalInfo.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
             </div>
          </section>
         )}

         {product.usageDirections && (
           <section>
            <h2 className="font-headline text-3xl font-semibold mb-4 text-primary">Usage Directions</h2>
            <div className="prose max-w-none text-muted-foreground">
                {product.usageDirections.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </section>
         )}
      </div>

      <Separator className="my-16" />

      <div className="space-y-12">
        <section className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">
            You Might Also Like
          </h2>
        </section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {suggestedProducts.map((p) => {
              const placeholder = PlaceHolderImages.find(img => img.id === p.imageIds[0]);
              const imageUrl = placeholder?.imageUrl ?? `https://picsum.photos/seed/${p.id}/400/400`;
              return (
                <Link key={p.id} href={`/products/${p.slug}`} className="group">
                  <Card className="overflow-hidden h-full flex flex-col">
                    <div className="relative h-64 w-full">
                      <Image
                        src={imageUrl}
                        alt={p.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={p.imageHints[0]}
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                       <h3 className="font-headline text-xl text-foreground">{p.name}</h3>
                       <p className="mt-2 text-lg font-semibold text-foreground/90">₹{p.price.toFixed(2)}</p>
                    </div>
                  </Card>
                </Link>
              );
            })}
        </div>
      </div>

    </div>
  );
}
