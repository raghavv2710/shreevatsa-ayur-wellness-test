// src/app/page.tsx

import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const customHeroImage = '/images/custom-hero.png'; // put in public/images/

  return (
    <div>
      {/* Hero Section */}
      <section className="relative w-full flex flex-col justify-end text-center text-white">
        {/* Hero Image */}
        <div className="relative w-full overflow-hidden">
          <Image
            src={customHeroImage}
            alt="Ayurvedic hero background"
            width={1920}
            height={1080}
            priority
            className="
              w-full object-cover
              h-auto
              md:h-[600px]   /* tablet */
              lg:h-[700px]   /* desktop */
            "
          />
        </div>

        {/* Button inside hero for desktop & tablet */}
        <div className="absolute bottom-8 left-0 w-full justify-center z-10 px-4 hidden md:flex">
          <Button asChild size="lg">
            <Link href="/products">Shop All Products</Link>
          </Button>
        </div>
      </section>

      {/* Button outside hero for mobile */}
      <div className="mt-6 flex justify-center px-4 md:hidden">
        <Button asChild size="lg">
          <Link href="/products">Shop All Products</Link>
        </Button>
      </div>

      {/* Featured Products */}
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary mb-4">
            Featured Products
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Handpicked for you, these are our community&apos;s most-loved wellness essentials.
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
