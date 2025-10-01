'use client';

import { useCart } from '@/context/CartContext';
import { SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetClose } from './ui/sheet';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MinusCircle, PlusCircle, Trash2, X, ShoppingCart } from 'lucide-react';
import { Separator } from './ui/separator';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { processCheckout } from '@/app/actions';

const CartSheet = () => {
  const { cartItems, removeFromCart, updateQuantity, cartCount, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleCheckout = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to proceed to checkout.",
        variant: "destructive",
      });
      return;
    }
    if (cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before checking out.",
        variant: "destructive",
      });
      return;
    }
    
    try {
      await processCheckout(cartItems);
      // Close the sheet by clicking the close button programmatically
      document.getElementById('cart-sheet-close')?.click();
      router.push('/checkout');
    } catch (error) {
      toast({
        title: "Checkout Error",
        description: "There was a problem processing your order. Please try again.",
        variant: "destructive",
      });
    }

  };

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
      <SheetHeader className="px-6">
        <SheetTitle className="font-headline text-2xl">Shopping Cart ({cartCount})</SheetTitle>
      </SheetHeader>
      <Separator />
      {cartItems.length > 0 ? (
        <>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-4 p-6">
              {cartItems.map((item) => {
                const placeholder = PlaceHolderImages.find((p) => p.id === item.product.imageId);
                const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/placeholder/100/100';
                return (
                  <div key={item.product.id} className="flex items-start gap-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={imageUrl}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        data-ai-hint={item.product.imageHint}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.product.name}</h3>
                      <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        >
                          <MinusCircle className="h-4 w-4" />
                        </Button>
                        <span>{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        >
                          <PlusCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
          <Separator />
          <SheetFooter className="p-6 bg-secondary/50">
            <div className="flex w-full flex-col gap-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and taxes will be calculated at checkout.
              </p>
              <Button
                size="lg"
                className="w-full"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </Button>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
          <ShoppingCart className="h-24 w-24 text-muted-foreground/30" strokeWidth={1} />
          <h3 className="font-headline text-xl font-semibold">Your cart is empty</h3>
          <p className="text-muted-foreground">Add some products to get started.</p>
          <SheetClose asChild>
            <Button>Continue Shopping</Button>
          </SheetClose>
        </div>
      )}
      <SheetClose id="cart-sheet-close" className="hidden">
        <X/>
      </SheetClose>
    </SheetContent>
  );
};

export default CartSheet;
