
import AddToCart from '@/components/cart/AddToCart';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({ product }: { product: Product }) {
  const placeholder = PlaceHolderImages.find((p) => p.id === product.imageIds[0]);
  const imageUrl = placeholder?.imageUrl ?? `https://picsum.photos/seed/${product.id}/400/400`;

  return (
    <Card className="overflow-hidden flex flex-col">
      <Link href={`/products/${product.slug}`} className="flex flex-col flex-grow">
        <CardHeader className="p-0">
          <div className="relative h-64 w-full">
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="object-contain"
              data-ai-hint={product.imageHints[0]}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-xl">{product.name}</CardTitle>
          <p className="mt-2 text-lg font-semibold">₹{product.price.toFixed(2)}</p>
        </CardContent>
      </Link>
      <CardFooter className="p-4 pt-0">
        <AddToCart product={{...product, imageId: product.imageIds[0], imageHint: product.imageHints[0]}} />
      </CardFooter>
    </Card>
  );
}
