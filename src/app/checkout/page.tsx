
'use client';

import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Phone } from 'lucide-react';

export default function CheckoutPage() {
  const { cart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="font-headline text-3xl">Your Cart is Empty</h1>
        <p className="mt-2 text-muted-foreground">
          Add some products to your cart before checking out.
        </p>
        <Button asChild className="mt-6">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Online Ordering Coming Soon!
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          We are currently setting up our online payment system to ensure a secure and seamless experience. In the meantime, we are happily accepting orders over the phone.
        </p>
        <div className="mt-8">
          <h2 className="text-2xl font-semibold font-headline">To Place Your Order, Please Call Us:</h2>
          <Button asChild variant="link" className="mt-2 text-2xl h-auto p-0">
             <a href="tel:9008335404" className="flex items-center gap-3">
                <Phone className="h-6 w-6" />
                <span>9008335404</span>
              </a>
          </Button>
        </div>
        <p className="mt-8 text-muted-foreground">
          Our team is ready to assist you. Thank you for your patience!
        </p>
        <Button asChild className="mt-10" variant="outline">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}
