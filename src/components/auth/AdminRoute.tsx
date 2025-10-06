'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from 'lucide-react';

export default function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return; // Wait for user status to be determined
    }

    if (!user) {
      router.push('/login'); // Not logged in, redirect to login
      return;
    }

    // This is a placeholder for checking custom claims
    // In a real app, you would get the token result and check claims.
    const isAdmin = (user as any).admin === true || user.email === 'shreevatsaayurwellness@gmail.com';

    if (!isAdmin) {
      router.push('/'); // Not an admin, redirect to home
    }
  }, [user, loading, router]);

  const isAdmin = user && ((user as any).admin === true || user.email === 'shreevatsaayurwellness@gmail.com');

  if (loading || !user || !isAdmin) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Verifying access...</p>
      </div>
    );
  }

  return <>{children}</>;
}
