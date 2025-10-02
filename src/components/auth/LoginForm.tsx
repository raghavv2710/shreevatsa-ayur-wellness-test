'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export default function LoginForm() {
  const { login, sendResetEmail } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await login(values.email, values.password);
      toast({ title: "Login Successful!" });
      router.push('/'); // Redirect to home page
    } catch (error: any) {
      console.error("Login error:", error.code);
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        toast({
          title: "Account Not Found",
          description: "This email isn't registered. Redirecting you to create an account.",
          variant: "destructive",
        });
        setTimeout(() => router.push('/signup'), 2000);
      } else if (error.code === 'auth/wrong-password') {
        setResetEmail(values.email);
        setShowReset(true);
        toast({
          title: "Incorrect Password",
          description: "The password you entered is incorrect. You can try again or reset your password below.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Login Failed",
          description: error.message || "An unexpected error occurred. Please try again.",
          variant: "destructive",
        });
      }
    }
  }

  const handleResetPassword = async () => {
    try {
      await sendResetEmail(resetEmail);
      setShowReset(false);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Unable to send reset email.",
        variant: "destructive",
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Sign In'}
        </Button>

        {showReset && (
          <div className="mt-4 text-center space-y-2">
            <p className="text-sm text-muted-foreground">Forgot your password?</p>
            <Button type="button" variant="outline" onClick={handleResetPassword}>
              Send Reset Link
            </Button>
          </div>
        )}
      </form>
    </Form>
  );
}
