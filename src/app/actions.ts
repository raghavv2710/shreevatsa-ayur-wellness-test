
'use server';

import { products as allProducts } from '@/lib/products';
import type { CartItem, CheckoutFormData } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import sha256 from 'crypto-js/sha256';

export async function processCheckout(cartItems: CartItem[], shippingInfo: CheckoutFormData) {
  // This server action is being deprecated in favor of the API route.
  // The logic has been moved to /api/payment/initiate/route.ts
  throw new Error("processCheckout is deprecated. Use the /api/payment/initiate API route.");
}
