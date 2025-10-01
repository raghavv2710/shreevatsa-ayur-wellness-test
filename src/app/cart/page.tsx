'use client';

import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MinusCircle, PlusCircle, Trash2, ShoppingCart, ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { processCheckout } from '@/app/actions';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartCount, totalPrice } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleCheckout = async () => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please log in to proceed to checkout.',
        variant: 'destructive',
      });
      return;
    }
    if (cartItems.length === 0) {
      toast({
        title: 'Cart is empty',
        description: 'Please add items to your cart before checking out.',
        variant: 'destructive',
      });
      return;
    }

    try {
      await processCheckout(cartItems);
      router.push('/checkout');
    } catch (error) {
      toast({
        title: 'Checkout Error',
        description: 'There was a problem processing your order. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
       <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Your Shopping Cart
        </h1>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Cart Items ({cartCount})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <ScrollArea className="h-[50vh]">
                    <div className="flex flex-col">
                    {cartItems.map((item, index) => {
                        const placeholder = PlaceHolderImages.find((p) => p.id === item.product.imageId);
                        const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/placeholder/100/100';
                        return (
                        <div key={item.product.id}>
                            <div className="flex items-center gap-4 p-4">
                                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
                                <Image
                                    src={imageUrl}
                                    alt={item.product.name}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={item.product.imageHint}
                                />
                                </div>
                                <div className="flex-1">
                                <h3 className="font-semibold text-lg">{item.product.name}</h3>
                                <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
                                <div className="mt-2 flex items-center gap-2">
                                    <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                    >
                                    <MinusCircle className="h-5 w-5" />
                                    </Button>
                                    <span className="text-lg font-semibold w-6 text-center">{item.quantity}</span>
                                    <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                    >
                                    <PlusCircle className="h-5 w-5" />
                                    </Button>
                                </div>
                                </div>
                                <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                onClick={() => removeFromCart(item.product.id)}
                                >
                                <Trash2 className="h-5 w-5" />
                                </Button>
                            </div>
                            {index < cartItems.length -1 && <Separator />}
                        </div>
                        );
                    })}
                    </div>
                </ScrollArea>
            </CardContent>
          </Card>
          
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                     <div className="flex justify-between font-medium">
                        <span>Subtotal</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Shipping</span>
                        <span>Calculated at next step</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Taxes</span>
                        <span>Calculated at next step</span>
                    </div>
                    <Separator />
                     <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button
                        size="lg"
                        className="w-full"
                        onClick={handleCheckout}
                    >
                        Proceed to Checkout
                    </Button>
                    <Button variant="link" asChild>
                        <Link href="/products">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Continue Shopping
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center min-h-[50vh] border-2 border-dashed rounded-lg">
          <ShoppingCart className="h-32 w-32 text-muted-foreground/20" strokeWidth={1} />
          <h3 className="font-headline text-2xl font-semibold">Your cart is empty</h3>
          <p className="text-muted-foreground max-w-sm">Looks like you haven't added any wellness products yet. Explore our collection to find something that resonates with you.</p>
          <Button asChild size="lg">
            <Link href="/products">Explore Products</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
