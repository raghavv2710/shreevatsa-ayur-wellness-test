
'use client';

import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { db } from '@/lib/firebase';
import { useAuth } from './AuthContext';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import type { CartItem as CartItemType } from '@/lib/types';


export interface CartItem extends CartItemType {
  // Keeping this interface separate in case we need to add client-only fields later
}

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  totalPrice: number;
  addToCart: (item: CartItem) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  isInCart: (productId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const fetchCart = async () => {
      if (!user) {
        setCart([]);
        return;
      }
      const cartRef = doc(db, 'carts', user.uid);
      const snapshot = await getDoc(cartRef);
      if (snapshot.exists()) {
        setCart(snapshot.data().items || []);
      } else {
        setCart([]);
        await setDoc(cartRef, { items: [] });
      }
    };
    fetchCart();
  }, [user]);

  const syncCart = async (items: CartItem[]) => {
    if (!user) return;
    const cartRef = doc(db, 'carts', user.uid);
    // Sanitize data before sending to Firestore, removing any undefined fields
    const sanitizedItems = items.map(({ productId, name, price, quantity, imageId, imageHint }) => ({
        productId, name, price, quantity, imageId: imageId ?? null, imageHint: imageHint ?? null
    }));
    await updateDoc(cartRef, { items: sanitizedItems });
  };

  const addToCart = async (item: CartItem) => {
    const existing = cart.find((i) => i.productId === item.productId);
    let updated;
    if (existing) {
      updated = cart.map((i) =>
        i.productId === item.productId ? { ...i, quantity: i.quantity + item.quantity } : i
      );
    } else {
      updated = [...cart, item];
    }
    setCart(updated);
    await syncCart(updated);
  };

  const removeFromCart = async (productId: string) => {
    const updated = cart.filter((i) => i.productId !== productId);
    setCart(updated);
    await syncCart(updated);
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    let updated;
    if (quantity <= 0) {
      updated = cart.filter((i) => i.productId !== productId);
    } else {
      updated = cart.map((i) =>
        i.productId === productId ? { ...i, quantity } : i
      );
    }
    setCart(updated);
    await syncCart(updated);
  };

  const clearCart = async () => {
    setCart([]);
    if (user) {
      const cartRef = doc(db, 'carts', user.uid);
      await setDoc(cartRef, { items: [] });
    }
  };
  
  const isInCart = (productId: string) => {
    return cart.some((item) => item.productId === productId);
  };

  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        totalPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
