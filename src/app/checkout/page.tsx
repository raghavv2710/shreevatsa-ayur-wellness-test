
'use client';

import { useEffect, useState, Suspense } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import CheckoutForm, { CheckoutFormData } from '@/components/checkout/CheckoutForm';
import { Loader2, ShoppingCart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { useSearchParams } from 'next/navigation';

type CheckoutStep = 'details' | 'processing' | 'confirmation';

function CheckoutComponent() {
  const [step, setStep] = useState<CheckoutStep>('details');
  const { cart, totalPrice, clearCart } = useCart();
  const { user, updateUserShippingInfo } = useAuth();
  const { toast } = useToast();
  const [shippingInfo, setShippingInfo] = useState<CheckoutFormData | null>(null);
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get('status');
  const orderId = searchParams.get('orderId');

  const shippingCost = totalPrice > 500 ? 0 : 50;
  const totalAmount = totalPrice + shippingCost;

  const handleDetailsSubmit = async (data: CheckoutFormData) => {
    setShippingInfo(data);
    setStep('processing');

    try {
      if (user) await updateUserShippingInfo(data);

      const cartData = cart.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }));

      const response = await fetch('/api/payment/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cartItems: cartData,
          shippingInfo: data,
        }),
      });

      const paymentData = await response.json();

      if (!response.ok || !paymentData.success) {
        let msg = 'Payment initiation failed. Please try again.';
        if (paymentData.message) {
          msg = `PhonePe Error: ${paymentData.message}`;
        }
        if (msg.toLowerCase().includes('missing')) {
          msg = 'There is a problem with the payment gateway configuration. Please contact support.';
        }
        throw new Error(msg);
      }
      
      const paymentUrl = paymentData?.data?.paymentUrl;
      if (!paymentUrl) {
        console.error('Payment initiation succeeded but no redirect URL found:', paymentData);
        throw new Error('Could not retrieve payment URL from PhonePe. Check server logs for the raw response.');
      }

      window.location.href = paymentUrl;
    } catch (error: any) {
      console.error('❌ Checkout error:', error);
      setStep('details');
      toast({
        title: 'Checkout Error',
        description: error.message,
        variant: 'destructive',
        duration: 9000,
      });
    }
  };

  useEffect(() => {
    if (paymentStatus === 'success') {
      clearCart();
      setStep('confirmation');
    } else if (paymentStatus === 'failure' || paymentStatus === 'error' || paymentStatus === 'pending') {
       const title = paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1);
       const description = paymentStatus === 'pending'
        ? 'Your payment is pending. We will update you once the status changes.'
        : 'Your payment could not be processed. Please try again.';
        
      toast({
        title: `Payment ${title}`,
        description,
        variant: paymentStatus === 'pending' ? 'default' : 'destructive',
      });
      // Do not reset step to 'details' immediately, allow user to see summary.
      // Redirect to home or products page might be better here.
    }
  }, [paymentStatus, clearCart, toast]);

  if (cart.length === 0 && step !== 'confirmation') {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <ShoppingCart className="h-24 w-24 text-muted-foreground/30 mb-6" strokeWidth={1}/>
        <h1 className="font-headline text-3xl">Your Cart is Empty</h1>
        <p className="mt-2 text-muted-foreground">Add some products to your cart before checking out.</p>
        <Button asChild className="mt-6">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Loader2 className="mx-auto h-16 w-16 animate-spin text-primary" />
        <h1 className="mt-6 font-headline text-3xl font-bold">Processing Your Order...</h1>
        <p className="mt-2 text-muted-foreground">Redirecting you to the payment page. Please wait.</p>
      </div>
    );
  }

  if (step === 'confirmation') {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="max-w-lg">
          <h1 className="font-headline text-4xl font-bold text-primary">Thank You For Your Order!</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your order has been placed successfully. A confirmation email will be sent shortly.
          </p>
          <p className="mt-2 text-muted-foreground">Order ID: {orderId}</p>
          <Button asChild className="mt-8">
            <Link href="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Shipping Details</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <CheckoutForm onSubmit={handleDetailsSubmit} />
        <div className="bg-muted/30 p-6 rounded-lg">
          <h3 className="font-headline text-2xl mb-4">Order Summary</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {cart.map(item => {
              const placeholder = PlaceHolderImages.find(p => p.id === item.imageId);
              const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/placeholder/100/100';
              return (
                <div key={item.productId} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Image
                      src={imageUrl}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="rounded-md object-contain"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              );
            })}
          </div>
          <Separator className="my-6" />
          <div className="space-y-2">
            <div className="flex justify-between">
              <p>Subtotal</p>
              <p>₹{totalPrice.toFixed(2)}</p>
            </div>
            <div className="flex justify-between">
              <p>Shipping</p>
              <p>{shippingCost > 0 ? `₹${shippingCost.toFixed(2)}` : 'Free'}</p>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-bold text-lg">
              <p>Total</p>
              <p>₹{totalAmount.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <CheckoutComponent />
      </Suspense>
    );
}
