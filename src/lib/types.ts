import type { User as FirebaseUser } from 'firebase/auth';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  imageHint: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type AppUser = FirebaseUser;
