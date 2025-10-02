'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CheckoutPage() {
  const [status, setStatus] = useState<'processing' | 'success' | 'redirecting'>('processing');
  const { clearCart } = useCart();

  useEffect(() => {
    if (status === 'processing') {
      const timer = setTimeout(() => {
        setStatus('success');
      }, 2000);
      return () => clearTimeout(timer);
    }

    if (status === 'success') {
      clearCart();
      const timer = setTimeout(() => {
        setStatus('redirecting');
      }, 2000);
      return () => clearTimeout(timer);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="max-w-md">
        {status === 'processing' && (
          <>
            <Loader2 className="mx-auto h-16 w-16 animate-spin text-primary" />
            <h1 className="mt-6 font-headline text-3xl font-bold">Processing Your Order</h1>
            <p className="mt-2 text-muted-foreground">Please wait while we prepare your order for payment.</p>
          </>
        )}
        {status === 'success' && (
          <>
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
            <h1 className="mt-6 font-headline text-3xl font-bold">Order Confirmed!</h1>
            <p className="mt-2 text-muted-foreground">Your order has been successfully created. You will now be redirected for payment.</p>
          </>
        )}
        {status === 'redirecting' && (
             <>
             <div className="flex justify-center items-center space-x-2">
                 <Loader2 className="h-16 w-16 animate-spin text-purple-600" />
                 <span className="text-3xl font-bold" style={{fontFamily: "'Alegreya Sans', sans-serif"}}>PhonePe</span>
             </div>
             <h1 className="mt-6 font-headline text-3xl font-bold">Redirecting...</h1>
             <p className="mt-4 text-muted-foreground">This is a simulation. In a real application, you would be redirected to the PhonePe payment page.</p>
             <p className="mt-2 text-sm text-muted-foreground">Thank you for your purchase!</p>
             <Button asChild className="mt-6">
                 <Link href="/">Return to Home</Link>
             </Button>
           </>
        )}
      </div>
    </div>
  );
}
