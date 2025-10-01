'use server';

import { generateWellnessTipContent, type GenerateWellnessTipContentInput } from '@/ai/flows/generate-wellness-tip-content';
import { products as allProducts } from '@/lib/products';
import type { CartItem } from '@/lib/types';

export async function generateWellnessTip(input: GenerateWellnessTipContentInput) {
  try {
    const result = await generateWellnessTipContent(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating wellness tip:', error);
    return { success: false, error: 'Failed to generate content. Please try again.' };
  }
}

export async function processCheckout(cartItems: CartItem[]) {
  // In a real app, you would:
  // 1. Verify the user is authenticated.
  // 2. Look up each product ID in your database to get the real, secure price.
  // 3. Calculate the total server-side.
  // 4. Create an order in your database.
  // 5. Initiate a payment transaction with the payment gateway (e.g., PhonePe).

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

  // Simulate creating an order and preparing for payment
  console.log(`Processing checkout for a total of $${total.toFixed(2)}`);

  return {
    success: true,
    orderId: `ORD-${Date.now()}`,
    amount: total,
  };
}
