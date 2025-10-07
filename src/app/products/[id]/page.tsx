
'use client';

import { useParams } from 'next/navigation';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AddToCart from '@/components/cart/AddToCart';
import { Separator } from '@/components/ui/separator';
import { ShieldCheck, Truck, Lock, Star, ChevronRight, Leaf, Heart, Brain, HelpingHand } from 'lucide-react';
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
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const benefitIcons = {
  default: <Leaf className="h-8 w-8 text-primary" />,
  'joint health': <HelpingHand className="h-8 w-8 text-primary" />,
  'digestive health': <Heart className="h-8 w-8 text-primary" />,
  'brain health': <Brain className="h-8 w-8 text-primary" />,
};

type BenefitIcon = keyof typeof benefitIcons;

// Mock data, in a real app this would come from a database
const reviews = [
    { name: 'Priya S.', rating: 5, comment: "This has been a game-changer for my digestion. I feel so much lighter and healthier. Highly recommend!", imageId: 'stomach_kare_liquid_1' },
    { name: 'Amit K.', rating: 5, comment: "Finally, something that actually works for my joint pain. I can move freely again. Thank you!", imageId: 'ortho_kare_combo_1' },
    { name: 'Sneha R.', rating: 4, comment: "The eye drops are very soothing after a long day of work on the computer. My eyes feel less strained.", imageId: 'eye_care_drops_1' },
];

const faqs = [
    { q: "Are there any side-effects?", a: "Our products are made from 100% natural Ayurvedic herbs and are generally safe for consumption. However, we always recommend consulting with your physician before starting any new health regimen." },
    { q: "Can I take this with my allopathic medication?", a: "Yes, our herbal products can typically be taken alongside allopathic medicines. However, it's best to keep a 1-2 hour gap between them and consult your doctor for personalized advice." },
    { q: "How long until I see results?", a: "Ayurveda works on balancing the body from within. While some benefits may be noticed quickly, we recommend consistent use for at least 3 months for optimal and lasting results." },
];

const whyChooseUs = [
    { icon: Leaf, title: 'Natural Ingredients', description: 'We source the purest, most potent herbs to create our formulations.' },
    { icon: Heart, title: 'Holistic Approach', description: 'Our products are designed to address the root cause of issues, not just the symptoms.' },
    { icon: Brain, title: 'Expert Formulated', description: 'Crafted by experienced Ayurvedic practitioners based on ancient wisdom.' },
];


export default function ProductPage() {
  const params = useParams();
  const { id } = params;

  const product = products.find((p) => p.slug === id);
  
  const [api, setApi] = useState<any>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    const handleSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", handleSelect);
    return () => api.off("select", handleSelect);
  }, [api]);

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
  });
  
  const productReview = reviews.find(r => r.imageId === product.imageIds[0]) ?? reviews[0];

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Image Carousel */}
          <div className="flex flex-col gap-4">
            <Carousel setApi={setApi} className="w-full">
              <CarouselContent>
                {productImages.map((img, index) => (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden rounded-lg shadow-lg">
                      <div className="relative aspect-square w-full">
                        <Image
                          src={img.url}
                          alt={`${product.name} image ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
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
                    "h-16 w-16 rounded-md overflow-hidden relative border-2 transition-colors",
                    current === index ? "border-primary" : "border-transparent"
                  )}
                >
                  <Image
                    src={img.url}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          </div>
          
          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="font-headline text-4xl lg:text-5xl font-bold text-primary">{product.name}</h1>
            
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className={cn("h-5 w-5", i < 4 ? "fill-current" : "")} /> )}
              </div>
              <span className="text-sm text-muted-foreground font-medium">(1,000+ reviews)</span>
            </div>

            <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
            
            <div className="mt-8">
              <p className="text-4xl font-bold text-foreground">
                ₹{product.price.toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground">MRP (incl. of all taxes)</p>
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
                    <span>YOUR INFORMATION IS SAFE</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Details Section */}
      <div className="bg-muted/30 mt-12">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-16">
          {product.additionalInfo && (
            <section>
              <h2 className="font-headline text-3xl font-semibold mb-8 text-center text-primary">Key Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {product.additionalInfo.split('\n').map((benefit, index) => (
                      <Card key={index} className="text-center p-6 shadow-md hover:shadow-lg transition-shadow">
                          {benefitIcons[product.benefitIcon as BenefitIcon] || benefitIcons.default}
                          <h3 className="mt-4 font-semibold text-lg">{benefit.split(':')[0]}</h3>
                          <p className="mt-1 text-muted-foreground text-sm">{benefit.split(':')[1]}</p>
                      </Card>
                  ))}
              </div>
            </section>
          )}

         {product.usageDirections && (
           <section>
            <h2 className="font-headline text-3xl font-semibold mb-8 text-center text-primary">How to Use</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {product.usageDirections.split('\n').map((direction, index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl font-headline">{index + 1}</div>
                        <p className="mt-4 font-semibold">{direction.split(':')[0]}</p>
                        <p className="mt-1 text-muted-foreground text-sm">{direction.split(':')[1]}</p>
                    </div>
                ))}
             </div>
          </section>
         )}

        <section>
            <h2 className="font-headline text-3xl font-semibold mb-8 text-center text-primary">What Our Customers Say</h2>
            <Card className="max-w-3xl mx-auto p-6 shadow-lg">
                <div className="flex items-center gap-2 text-yellow-500">
                    {[...Array(productReview.rating)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
                <blockquote className="mt-4 text-lg italic text-foreground">"{productReview.comment}"</blockquote>
                <p className="mt-4 font-semibold text-right">- {productReview.name}</p>
            </Card>
        </section>

        <section>
            <h2 className="font-headline text-3xl font-semibold mb-8 text-center text-primary">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="max-w-3xl mx-auto">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="font-semibold text-lg">{faq.q}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-base">
                            {faq.a}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </section>
        
        <section>
            <h2 className="font-headline text-3xl font-semibold mb-8 text-center text-primary">Why Choose Shreevatsa?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {whyChooseUs.map((item, index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                         <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary">
                             <item.icon className="h-8 w-8 text-primary" />
                         </div>
                        <h3 className="mt-4 font-semibold text-xl">{item.title}</h3>
                        <p className="mt-1 text-muted-foreground">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>

        </div>
      </div>
      
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center mb-12">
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
                  <Card className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-64 w-full">
                      <Image
                        src={imageUrl}
                        alt={p.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        data-ai-hint={p.imageHints[0]}
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                       <h3 className="font-headline text-xl text-foreground group-hover:text-primary">{p.name}</h3>
                       <p className="mt-auto pt-2 text-lg font-semibold text-foreground/90">₹{p.price.toFixed(2)}</p>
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
