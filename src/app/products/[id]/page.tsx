'use client';

import { useParams } from 'next/navigation';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import AddToCart from '@/components/cart/AddToCart';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { ShieldCheck, Truck, Lock } from 'lucide-react';
import type { Product } from '@/lib/types';

export default function ProductPage() {
  const params = useParams();
  const { id } = params;

  const product = products.find((p) => p.id === id);
  const suggestedProducts = products.filter((p) => p.id !== id).slice(0, 4);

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

      <div className="mt-16">
        <Accordion type="single" collapsible defaultValue="description" className="w-full">
            {product.longDescription && (
              <AccordionItem value="description">
                  <AccordionTrigger className="text-xl font-headline">Description</AccordionTrigger>
                  <AccordionContent className="prose max-w-none text-muted-foreground">
                      {product.longDescription.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </AccordionContent>
              </AccordionItem>
            )}
            {product.additionalInfo && (
              <AccordionItem value="additional-info">
                  <AccordionTrigger className="text-xl font-headline">Additional Information</AccordionTrigger>
                  <AccordionContent className="prose max-w-none text-muted-foreground">
                      {product.additionalInfo.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </AccordionContent>
              </AccordionItem>
            )}
             {product.usageDirections && (
              <AccordionItem value="usage">
                  <AccordionTrigger className="text-xl font-headline">Usage Directions</AccordionTrigger>
                  <AccordionContent className="prose max-w-none text-muted-foreground">
                      {product.usageDirections.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </AccordionContent>
              </AccordionItem>
             )}
        </Accordion>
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
              const placeholder = PlaceHolderImages.find(img => img.id === p.imageId);
              const imageUrl = placeholder?.imageUrl ?? `https://picsum.photos/seed/${p.id}/400/400`;
              return (
                <Link key={p.id} href={`/products/${p.id}`} className="group">
                  <Card className="overflow-hidden h-full flex flex-col">
                    <div className="relative h-64 w-full">
                      <Image
                        src={imageUrl}
                        alt={p.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={p.imageHint}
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
