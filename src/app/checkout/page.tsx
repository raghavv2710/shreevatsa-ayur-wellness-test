
'use client';

import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import CheckoutForm, { CheckoutFormData } from '@/components/checkout/CheckoutForm';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { useSearchParams } from 'next/navigation';
import { processCheckout } from '../actions';

type CheckoutStep = 'details' | 'processing' | 'confirmation';

export default function CheckoutPage() {
  const [step, setStep] = useState<CheckoutStep>('details');
  const { cart, totalPrice, clearCart } = useCart();
  const { user, updateUserShippingInfo } = useAuth();
  const { toast } = useToast();
  const [shippingInfo, setShippingInfo] = useState<CheckoutFormData | null>(null);
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get('status');

  const shippingCost = totalPrice > 50 ? 0 : 5;
  const totalAmount = totalPrice + shippingCost;
  
  const APP_BASE_URL = process.env.NEXT_PUBLIC_APP_BASE_URL!;

  const handleDetailsSubmit = async (data: CheckoutFormData) => {
    setShippingInfo(data);
    setStep('processing');

    try {
      // 1. Validate Address
      const validationResponse = await fetch('/api/validate-address', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
      });

      const validationResult = await validationResponse.json();

      if (!validationResponse.ok || !validationResult.isValid) {
          throw new Error(validationResult.message || 'Invalid shipping address. Please check and try again.');
      }
      
      // 2. Update user profile
      await updateUserShippingInfo(data);
      
      // 3. Process checkout and get payment details
      await processCheckout(cart.map(item => ({ product: { id: item.productId, price: item.price }, quantity: item.quantity })), data);


      // 4. Initiate payment
      const response = await fetch(`${APP_BASE_URL}/api/payment/initiate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Math.round(totalAmount * 100)
        })
      });

      const paymentData = await response.json();

      const paymentUrl = paymentData?.data?.instrumentResponse?.redirectInfo?.url;
      if (!response.ok || !paymentUrl) {
        throw new Error(paymentData?.message || 'Payment initiation failed.');
      }

      window.location.href = paymentUrl;
    } catch (error: any) {
      console.error('Checkout error:', error);
      setStep('details');
      toast({
        title: 'Checkout Error',
        description: error.message || 'There was a problem processing your order. Please try again.',
        variant: 'destructive'
      });
    }
  };

  useEffect(() => {
    if (paymentStatus === 'success') {
      clearCart();
      setStep('confirmation');
    } else if (paymentStatus === 'failure' || paymentStatus === 'error') {
      toast({
        title: 'Payment Failed',
        description: 'Your payment could not be processed. Please try again.',
        variant: 'destructive'
      });
      setStep('details');
    }
  }, [paymentStatus, clearCart, toast]);

  // UI states
  if (cart.length === 0 && paymentStatus !== 'success') {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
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
        <div className="max-w-md">
          <Loader2 className="mx-auto h-16 w-16 animate-spin text-primary" />
          <h1 className="mt-6 font-headline text-3xl font-bold">Processing Your Order...</h1>
          <p className="mt-2 text-muted-foreground">Validating address and preparing for payment. Please wait.</p>
        </div>
      </div>
    );
  }

  if (step === 'confirmation' || paymentStatus === 'success') {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="max-w-lg">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <span className="text-3xl font-bold font-sans">PhonePe</span>
          </div>
          <h1 className="font-headline text-4xl font-bold text-primary">
            Thank You For Your Order!
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your order has been placed successfully. A confirmation email will be sent shortly.
          </p>
          <p className="mt-2 text-muted-foreground">
            Transaction ID: {searchParams.get('txId')}
          </p>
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
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Shipping Details
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <CheckoutForm onSubmit={handleDetailsSubmit} />

        <div className="bg-muted/30 p-6 rounded-lg">
          <h3 className="font-headline text-2xl mb-4">Order Summary</h3>
          <div className="space-y-4">
            {cart.map((item) => {
              const placeholder = PlaceHolderImages.find((p) => p.id === item.imageId);
              const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/placeholder/100/100';
              return (
                <div key={item.productId} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Image
                      src={imageUrl}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="rounded-md object-cover"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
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
