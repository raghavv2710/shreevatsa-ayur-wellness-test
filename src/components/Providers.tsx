'use client';

import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/cart/CartContext';
import { Toaster } from '@/components/ui/toaster';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        {children}
        <Toaster />
      </CartProvider>
    </AuthProvider>
  );
}
