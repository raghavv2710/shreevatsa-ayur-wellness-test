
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
  usageDirections?: string;
};

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageHint?: string;
  imageId?: string;
}

export interface AppUser extends FirebaseUser {
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  phone?: string;
  admin?: boolean;
};






