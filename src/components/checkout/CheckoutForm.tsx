'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { statesOfIndia } from '@/lib/states';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getPincodeDetails } from '@/lib/pincode-db';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  firstName: z.string().min(2, { message: 'First name must be at least 2 characters.' }),
  middleName: z.string().optional(),
  lastName: z.string().min(2, { message: 'Last name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  phone: z.string().regex(/^[6-9]\d{9}$/, { message: 'Please enter a valid 10-digit Indian mobile number.' }),
  addressLine1: z.string().min(5, { message: 'Address must be at least 5 characters.' }),
  addressLine2: z.string().optional(),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, { message: 'Please enter a valid 6-digit Indian pincode.' }),
  city: z.string().min(2, { message: 'City must be at least 2 characters.' }),
  state: z.string().min(2, { message: 'Please select a state.' }),
});

export type CheckoutFormData = z.infer<typeof formSchema>;

interface CheckoutFormProps {
  onSubmit: (data: CheckoutFormData) => void;
}

export default function CheckoutForm({ onSubmit }: CheckoutFormProps) {
  const { user } = useAuth();
  const pathname = usePathname();
  const { toast } = useToast();
  const [isVerifyingPincode, setIsVerifyingPincode] = useState(false);
  const [isPincodeVerified, setIsPincodeVerified] = useState(false);
  
  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      middleName: '',
      lastName: '',
      email: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        firstName: user.firstName || user.displayName?.split(' ')[0] || '',
        middleName: user.middleName || '',
        lastName: user.lastName || user.displayName?.split(' ').slice(1).join(' ') || '',
        email: user.email || '',
        phone: user.phone || '',
        addressLine1: user.addressLine1 || '',
        addressLine2: user.addressLine2 || '',
        city: user.city || '',
        state: user.state || '',
        pincode: user.pincode || '',
      });
      if (user.pincode && user.city && user.state) {
        setIsPincodeVerified(true);
      }
    }
  }, [user, form]);
  
  const handlePincodeVerify = async () => {
    const pincode = form.getValues('pincode');
    
    // Manually trigger validation for the pincode field
    const isValid = await form.trigger('pincode');

    if (!isValid) {
        toast({
            title: 'Invalid Pincode',
            description: form.getFieldState('pincode').error?.message || 'Please enter a valid 6-digit pincode first.',
            variant: 'destructive',
        });
        return;
    }
    
    setIsVerifyingPincode(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const details = getPincodeDetails(pincode);
    
    setIsVerifyingPincode(false);
    if (details) {
        form.setValue('city', details.city, { shouldValidate: true });
        form.setValue('state', details.state, { shouldValidate: true });
        setIsPincodeVerified(true);
        toast({
            title: 'Pincode Verified',
            description: `City and State have been set to ${details.city}, ${details.state}.`,
        });
    } else {
        setIsPincodeVerified(false);
        form.setError('pincode', { type: 'manual', message: 'This pincode is not serviceable.' });
        toast({
            title: 'Invalid Pincode',
            description: 'The entered pincode could not be found or is not serviceable.',
            variant: 'destructive',
        });
    }
  };

  const handlePincodeChange = () => {
    if(isPincodeVerified) {
        setIsPincodeVerified(false);
        form.setValue('city', '');
        form.setValue('state', '');
    }
  }

  const { isSubmitting } = form.formState;

  const isProfilePage = pathname === '/profile';
  const buttonText = isProfilePage ? 'Update Profile' : 'Place Order';

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input placeholder="Your first name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input placeholder="Your last name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
            control={form.control}
            name="middleName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Middle Name (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="Your middle name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                    <Input placeholder="10-digit mobile number" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <FormField
          control={form.control}
          name="addressLine1"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address Line 1</FormLabel>
              <FormControl>
                <Input placeholder="House no, Building, Street" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="addressLine2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address Line 2 (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="Apartment, suite, unit, etc." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
            control={form.control}
            name="pincode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pincode</FormLabel>
                <div className="flex gap-2 items-center">
                    <FormControl>
                      <Input placeholder="e.g., 560001" {...field} onChange={(e) => {
                          field.onChange(e);
                          handlePincodeChange();
                      }} />
                    </FormControl>
                    <Button type="button" onClick={handlePincodeVerify} disabled={isVerifyingPincode || isPincodeVerified}>
                        {isVerifyingPincode ? <Loader2 className="h-4 w-4 animate-spin" /> : isPincodeVerified ? <CheckCircle className="h-4 w-4 text-green-500" /> : 'Verify'}
                    </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Bengaluru" {...field} readOnly={isPincodeVerified} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>State</FormLabel>
                <Select onValueChange={field.onChange} value={field.value} disabled={isPincodeVerified}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a state" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {statesOfIndia.map((state) => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <Button type="submit" className="w-full" disabled={isSubmitting || !isPincodeVerified}>
          {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 
           !isPincodeVerified ? <><AlertCircle className="mr-2 h-4 w-4" /> Please verify pincode</> :
           buttonText
          }
        </Button>
      </form>
    </Form>
  );
}
