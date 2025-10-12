'use server';

import { products as allProducts } from '@/lib/products';
import type { CartItem, CheckoutFormData } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import sha256 from 'crypto-js/sha256';


export async function processCheckout(cartItems: CartItem[], shippingInfo: CheckoutFormData) {
  // This function is now simplified as the core logic is moved to the payment API route.
  // We can still keep server-side validation here.

  let total = 0;
  for (const item of cartItems) {
    const product = allProducts.find(p => p.id === item.product.id);
    if (!product) {
      throw new Error(`Product with ID ${item.product.id} not found.`);
    }
    // Use the secure price from the backend data source
    total += product.price * item.quantity;
  }

  // This simple check ensures client-side total matches server-side.
  const clientTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  if (Math.abs(total - clientTotal) > 0.01) {
    // This is a basic check. A more robust check might be needed.
    console.warn("Client-side price manipulation detected or price mismatch.");
    // We will proceed with the server-calculated total.
  }

  console.log(`Validated checkout for a total of ₹${total.toFixed(2)}`);

  return {
    success: true,
    orderId: `ORD-${Date.now()}`,
    amount: total,
  };
}
