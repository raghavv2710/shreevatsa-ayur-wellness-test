
'use client';

import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import type { CheckoutFormData } from '@/components/checkout/CheckoutForm';
import { Loader2 } from 'lucide-react';
import { processCheckout } from '@/app/actions';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';

type CheckoutStep = 'summary' | 'details' | 'processing' | 'confirmation';

export default function CheckoutPage() {
  const [step, setStep] = useState<CheckoutStep>('summary');
  const { cart, totalPrice, clearCart } = useCart();
  const { user, updateUserShippingInfo } = useAuth();
  const { toast } = useToast();
  const [shippingInfo, setShippingInfo] = useState<CheckoutFormData | null>(null);

  const shippingCost = totalPrice > 50 ? 0 : 5;
  const totalAmount = totalPrice + shippingCost;

  const handleDetailsSubmit = async (data: CheckoutFormData) => {
    setShippingInfo(data);
    setStep('processing');
    
    try {
      await updateUserShippingInfo(data);
      await processCheckout(cart);

      setTimeout(() => {
        setStep('confirmation');
      }, 2000);
    } catch (error) {
      setStep('details');
      toast({
        title: 'Checkout Error',
        description: 'There was a problem processing your order. Please try again.',
        variant: 'destructive',
      });
    }
  };

  useEffect(() => {
    if (step === 'confirmation') {
      clearCart();
    }
  }, [step, clearCart]);

  if (cart.length === 0 && step !== 'confirmation') {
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
                <h1 className="mt-6 font-headline text-3xl font-bold">Placing Your Order...</h1>
                <p className="mt-2 text-muted-foreground">Please wait while we finalize your order.</p>
            </div>
        </div>
    );
  }
  
  if (step === 'confirmation') {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="max-w-lg">
           <div className="flex justify-center items-center space-x-2 mb-6">
                <span className="text-3xl font-bold" style={{fontFamily: "'Alegreya Sans', sans-serif"}}>PhonePe</span>
           </div>
          <h1 className="font-headline text-4xl font-bold text-primary">Thank You, {shippingInfo?.firstName}!</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your order has been placed successfully. A confirmation email will be sent to {shippingInfo?.email} shortly.
          </p>
          <p className="mt-2 text-muted-foreground">
            This is a simulation. In a real application, you would now be redirected to the PhonePe payment gateway to complete your purchase.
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
                {step === 'summary' ? 'Order Summary' : 'Shipping Details'}
            </h1>
        </div>

        {step === 'summary' && (
            <Card>
                <CardHeader>
                    <CardTitle>Items in Your Cart</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {cart.map(item => {
                            const placeholder = PlaceHolderImages.find(p => p.id === item.imageId);
                            const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/placeholder/100/100';
                            return (
                                <div key={item.productId} className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <Image src={imageUrl} alt={item.name} width={64} height={64} className="rounded-md object-cover" data-ai-hint={item.imageHint} />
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
                </CardContent>
                <CardFooter>
                    <Button className="w-full" size="lg" onClick={() => setStep('details')}>Confirm and Proceed</Button>
                </CardFooter>
            </Card>
        )}

        {step === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <CheckoutForm onSubmit={handleDetailsSubmit} />
                <div className="bg-muted/30 p-6 rounded-lg">
                    <h3 className="font-headline text-2xl mb-4">Order Total</h3>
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
                     <Button variant="link" onClick={() => setStep('summary')} className="mt-4 px-0">
                        &larr; Back to summary
                    </Button>
                </div>
            </div>
        )}
    </div>
  );
}
