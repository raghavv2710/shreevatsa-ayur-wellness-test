
'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import type { CheckoutFormData } from '@/components/checkout/CheckoutForm';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProfilePage() {
  const { user, loading, updateUserShippingInfo } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleUpdate = async (data: CheckoutFormData) => {
    try {
      await updateUserShippingInfo(data);
      toast({
        title: 'Profile Updated',
        description: 'Your information has been successfully saved.',
      });
    } catch (error) {
      // The toast is already handled in the AuthContext, so no need to show another one here.
    }
  };

  if (loading || !user) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Your Profile
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Update your shipping and contact information below.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Update Your Information</CardTitle>
        </CardHeader>
        <CardContent>
          <CheckoutForm onSubmit={handleUpdate} />
        </CardContent>
      </Card>
    </div>
  );
}
