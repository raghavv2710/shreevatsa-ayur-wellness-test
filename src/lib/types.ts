
import type { User as FirebaseUser } from 'firebase/auth';

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  imageIds: string[];
  imageHints: string[];
  longDescription?: string;
  additionalInfo?: string;
  benefitIcon?: string; // New field for benefit icons
  usageDirections?: string;
  suitability?: string;
};

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageHint?: string;
  imageId?: string;
  product: { id: string; price: number };
}

export interface AppUser extends FirebaseUser {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  pincode?: string;
  phone?: string;
  admin?: boolean;
};

// Simplified form data to match the new form structure
export interface CheckoutFormData {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  pincode: string;
  city: string;
  state: string;
}
