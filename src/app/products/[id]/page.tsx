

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
  default: <Leaf className="h-10 w-10 text-primary" />,
  'joint health': <HelpingHand className="h-10 w-10 text-primary" />,
  'digestive health': <Heart className="h-10 w-10 text-primary" />,
  'brain health': <Brain className="h-10 w-10 text-primary" />,
};

type BenefitIcon = keyof typeof benefitIcons;

const whyChooseUs = [
    { icon: Leaf, title: '100% Natural Ingredients', description: 'We source the purest, most potent herbs to create our formulations.' },
    { icon: Heart, title: 'Holistic Ayurvedic Approach', description: 'Our products address the root cause, not just symptoms, for lasting wellness.' },
    { icon: Brain, title: 'Expert Formulated & Tested', description: 'Crafted by experienced practitioners and backed by modern research.' },
];

const faqs = [
    { q: "Are there any side-effects?", a: "Our products are made from 100% natural Ayurvedic herbs and are generally safe for consumption. However, we always recommend consulting with your physician before starting any new health regimen." },
    { q: "Can I take this with my allopathic medication?", a: "Yes, our herbal products can typically be taken alongside allopathic medicines. However, it's best to keep a 1-2 hour gap between them and consult your doctor for personalized advice." },
    { q: "How long until I see results?", a: "Ayurveda works on balancing the body from within. While some benefits may be noticed quickly, we recommend consistent use for at least 3 months for optimal and lasting results." },
];

const reviews = [
    { name: 'Priya S.', rating: 5, comment: "This has been a game-changer for my digestion. I feel so much lighter and healthier. Highly recommend!", imageId: 'stomach_kare_liquid_1' },
    { name: 'Amit K.', rating: 5, comment: "Finally, something that actually works for my joint pain. I can move freely again. Thank you!", imageId: 'ortho_kare_combo_1' },
    { name: 'Sneha R.', rating: 4, comment: "The eye drops are very soothing after a long day of work on the computer. My eyes feel less strained.", imageId: 'eye_care_drops_1' },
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
  
  const productReview = reviews.find(r => r.imageId === (product.imageIds[0] ?? '')) ?? reviews[0];

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          <div className="flex flex-col gap-4">
             {productImages.length > 1 ? (
              <>
                <Carousel setApi={setApi} className="w-full">
                  <CarouselContent>
                    {productImages.map((img, index) => (
                      <CarouselItem key={index}>
                        <Card className="overflow-hidden rounded-lg shadow-lg border-2 border-primary/10">
                          <div className="relative aspect-square w-full">
                            <Image
                              src={img.url}
                              alt={`${product.name} image ${index + 1}`}
                              fill
                              className="object-contain"
                              sizes="(max-width: 768px) 100vw, 50vw"
                              data-ai-hint={img.hint}
                              priority={index === 0}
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
                        "h-16 w-16 rounded-md overflow-hidden relative border-4 transition-all duration-300",
                        current === index ? "border-primary shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={img.url}
                        alt={`Thumbnail ${index + 1}`}
                        fill
                        className="object-contain"
                        sizes="64px"
                      />
                    </button>
                  ))}
                </div>
              </>
            ) : productImages.length === 1 && (
                 <Card className="overflow-hidden rounded-lg shadow-lg border-2 border-primary/10">
                    <div className="relative aspect-square w-full">
                    <Image
                        src={productImages[0].url}
                        alt={`${product.name} image 1`}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        data-ai-hint={productImages[0].hint}
                        priority
                    />
                    </div>
                </Card>
            )}
          </div>
          
          <div className="flex flex-col justify-center">
            <h1 className="font-headline text-4xl lg:text-5xl font-extrabold text-primary">{product.name}</h1>
            
            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className={cn("h-5 w-5", i < 4 ? "fill-current" : "")} /> )}
              </div>
              <span className="text-sm text-foreground/80 font-medium">(1,000+ reviews)</span>
            </div>

            <p className="mt-4 text-lg text-foreground/90 leading-relaxed">{product.longDescription}</p>
            
            <div className="mt-8 bg-primary/10 p-4 rounded-lg">
              <p className="text-4xl font-bold text-primary">
                ₹{product.price.toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground font-semibold">MRP (inclusive of all taxes)</p>
            </div>

            <div className="mt-8">
              <AddToCart product={{...product, imageId: product.imageIds[0], imageHint: product.imageHints[0]}} />
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 text-center text-sm text-muted-foreground">
                <div className="flex flex-col items-center gap-2">
                    <Truck className="h-7 w-7 text-primary" />
                    <span className='font-semibold'>COD AVAILABLE</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Lock className="h-7 w-7 text-primary" />
                    <span className='font-semibold'>100% SECURE CHECKOUT</span>
                </div>
                 <div className="flex flex-col items-center gap-2">
                    <ShieldCheck className="h-7 w-7 text-primary" />
                    <span className='font-semibold'>AUTHENTIC & TESTED</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-muted/40 mt-12">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-20">
          {product.additionalInfo && (
            <section>
              <h2 className="font-headline text-4xl font-bold mb-10 text-center text-primary">Key Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {product.additionalInfo.split('\n').map((benefit, index) => (
                      <Card key={index} className="text-center p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-accent">
                          {benefitIcons[product.benefitIcon as BenefitIcon] || benefitIcons.default}
                          <h3 className="mt-5 font-bold text-xl text-foreground">{benefit.split(':')[0]}</h3>
                          <p className="mt-2 text-muted-foreground">{benefit.split(':')[1]}</p>
                      </Card>
                  ))}
              </div>
            </section>
          )}

         {product.usageDirections && (
           <section>
            <h2 className="font-headline text-4xl font-bold mb-10 text-center text-primary">Simple Steps to Wellness</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
                {product.usageDirections.split('\n').map((direction, index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                        <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary text-primary-foreground font-bold text-4xl font-headline shadow-lg">{index + 1}</div>
                        <h3 className="mt-5 font-bold text-xl text-foreground">{direction.split(':')[0]}</h3>
                        <p className="mt-2 text-muted-foreground">{direction.split(':')[1]}</p>
                    </div>
                ))}
             </div>
             <p className="text-center text-lg font-semibold text-primary mt-10 max-w-3xl mx-auto bg-primary/10 p-4 rounded-lg">
                For best results, consume as directed by your physician to align with your body's unique needs.
             </p>
          </section>
         )}

        <section>
            <h2 className="font-headline text-4xl font-bold mb-10 text-center text-primary">What Our Customers Say</h2>
            <Card className="max-w-3xl mx-auto p-8 shadow-xl bg-gradient-to-br from-primary/90 to-primary text-primary-foreground rounded-xl">
                <div className="flex items-center gap-2 text-yellow-400">
                    {[...Array(productReview.rating)].map((_, i) => <Star key={i} className="h-6 w-6 fill-current" />)}
                </div>
                <blockquote className="mt-4 text-xl italic">"{productReview.comment}"</blockquote>
                <p className="mt-4 font-bold text-lg text-right">- {productReview.name}</p>
            </Card>
        </section>

        <section>
            <h2 className="font-headline text-4xl font-bold mb-10 text-center text-primary">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="max-w-3xl mx-auto">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className='bg-card border border-border/50 rounded-lg mb-4 shadow-sm px-4'>
                        <AccordionTrigger className="font-bold text-lg text-left hover:no-underline">{faq.q}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-2">
                            {faq.a}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </section>
        
        <section>
            <h2 className="font-headline text-4xl font-bold mb-10 text-center text-primary">Why Choose Shreevatsa Ayur Wellness?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-5xl mx-auto">
                {whyChooseUs.map((item, index) => (
                    <div key={index} className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-lg border-b-4 border-accent">
                         <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary/10">
                             <item.icon className="h-10 w-10 text-primary" />
                         </div>
                        <h3 className="mt-5 font-bold text-xl">{item.title}</h3>
                        <p className="mt-2 text-muted-foreground">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>

        </div>
      </div>
      
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">
            You Might Also Like
          </h2>
        </section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {suggestedProducts.map((p) => {
              const placeholder = PlaceHolderImages.find(img => img.id === p.imageIds[0]);
              const imageUrl = placeholder?.imageUrl ?? `https://picsum.photos/seed/${p.id}/400/400`;
              return (
                <Link key={p.id} href={`/products/${p.slug}`} className="group">
                  <Card className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-shadow duration-300 rounded-lg">
                    <div className="relative h-64 w-full overflow-hidden">
                      <Image
                        src={imageUrl}
                        alt={p.name}
                        fill
                        className="object-contain transition-transform duration-500 ease-in-out group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        data-ai-hint={p.imageHints[0]}
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col bg-card">
                       <h3 className="font-headline text-xl text-foreground group-hover:text-primary transition-colors">{p.name}</h3>
                       <p className="mt-auto pt-2 text-lg font-bold text-primary/90">₹{p.price.toFixed(2)}</p>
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
