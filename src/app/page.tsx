import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'chyawanprash');

  return (
    <div>
      <section className="relative w-full h-[60vh] flex items-center justify-center text-center text-white bg-secondary/50">
        <div className="absolute inset-0">
         <Image 
            src={heroImage?.imageUrl ?? 'https://picsum.photos/seed/hero/1920/1080'}
            alt="Ayurvedic ingredients"
            fill
            className="object-cover z-0"
            data-ai-hint="herbal ingredients"
            priority
          />
          <div className="absolute inset-0 bg-black/40 z-10"></div>
        </div>
        <div className="relative z-20 container mx-auto px-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Embrace Your Natural Radiance
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-white/90">
            Discover the timeless wisdom of Ayurveda with our authentic, natural products designed to rejuvenate your body and soul.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/products">Shop All Products</Link>
          </Button>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary mb-4">
            Featured Products
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Handpicked for you, these are our community's most-loved wellness essentials.
          </p>
        </section>

        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild variant="outline">
                <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
