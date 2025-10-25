
'use client';

import { motion } from 'framer-motion';
import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const customHeroImage = '/images/custom-hero.png'; // Use a high-resolution image (e.g., 3000x1500 or higher)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative w-full text-center text-white">
        {/* Fade-in Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.2,
            ease: 'easeOut',
          }}
          className="relative w-full overflow-hidden"
        >
          <Image
            src={customHeroImage}
            alt="Ayurvedic hero background"
            width={3000}
            height={1500}
            priority
            quality={100}
            className={`
              w-full object-contain
              h-[60vh]          /* adaptive height */
              sm:h-[70vh]
              md:h-[80vh]
              lg:h-[85vh]
              xl:h-[90vh]
              object-[center_30%] sm:object-center  /* focus crop: keeps main subject visible on mobile */
            `}
          />
        </motion.div>
      </section>

      {/* Shop All Products Button */}
      <div className="flex justify-center mt-8 px-4">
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
