
'use client';

import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Phone, ShoppingCart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import type { CheckoutFormData } from '@/components/checkout/CheckoutForm';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const subtotal = totalPrice;
  const shippingCost = subtotal > 500 ? 0 : 50;
  const totalAmount = subtotal + shippingCost;

  const handleProcessOrder = async (shippingInfo: CheckoutFormData) => {
    setIsLoading(true);

    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please log in to place an order.',
        variant: 'destructive',
      });
      router.push('/login');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/payment/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cartItems: cart,
          shippingInfo,
        }),
      });

      const result = await response.json();

      if (result.success && result.data.paymentUrl) {
        toast({
          title: 'Redirecting to Payment',
          description: 'Please complete your payment on the PhonePe page.',
        });
        // Redirect to PhonePe
        router.push(result.data.paymentUrl);
      } else {
        throw new Error(result.message || 'Failed to initiate payment.');
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast({
        title: 'Order Failed',
        description: error.message || 'There was an issue processing your order. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
    // No need to set isLoading to false here, as the user will be redirected.
  };

  const handleOrderConfirmation = () => {
    // This function will be triggered by the form's onSubmit,
    // so we just need to show the dialog. The form itself will handle the submission.
    if (formRef.current) {
       // A way to trigger form validation before showing the dialog
      formRef.current.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    }
  };

  // This ref will be attached to the form inside CheckoutForm
  const formRef = useRef<HTMLFormElement>(null);


  if (cart.length === 0) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <ShoppingCart className="h-24 w-24 text-muted-foreground/30 mb-6" strokeWidth={1}/>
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
    <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Checkout
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Please review your order and provide your shipping details to complete the purchase.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side: Shipping Form */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Shipping Information</CardTitle>
            <CardDescription>
              Enter the address where you want to receive your order.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CheckoutForm onSubmit={handleProcessOrder} />
          </CardContent>
        </Card>

        {/* Right Side: Order Summary */}
        <Card className="shadow-lg h-fit">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="max-h-80 overflow-y-auto space-y-4 pr-2">
              {cart.map((item) => {
                const placeholder = PlaceHolderImages.find((p) => p.id === item.imageId);
                const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/placeholder/100/100';
                return (
                  <div key={item.productId} className="flex items-center gap-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border">
                      <Image
                        src={imageUrl}
                        alt={item.name}
                        fill
                        className="object-contain"
                        data-ai-hint={item.imageHint}
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm line-clamp-2">{item.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {item.quantity} x ₹{item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                );
              })}
            </div>
            <Separator />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">₹{shippingCost.toFixed(2)}</span>
              </div>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            {/* The button is now inside the CheckoutForm component */}
          </CardFooter>
        </Card>
      </div>

       <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Your Order</AlertDialogTitle>
            <AlertDialogDescription>
              You will be redirected to PhonePe to complete your payment securely. Are you ready to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              // This is where the actual form submission is triggered
              document.getElementById('checkout-form-submit-button')?.click();
            }} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Proceed to Payment
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
