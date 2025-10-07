
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { statesOfIndia } from '@/lib/states';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
  const autocompleteInputRef = useRef<HTMLInputElement | null>(null);
  const autocompleteInstanceRef = useRef<google.maps.places.Autocomplete | null>(null);
  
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
    }
  }, [user, form]);
  
  const handlePlaceChanged = () => {
    if (!autocompleteInstanceRef.current) return;
    const place = autocompleteInstanceRef.current.getPlace();
    if (!place || !place.address_components) return;

    const getAddressComponent = (type: string, nameType: 'long_name' | 'short_name' = 'long_name') => {
      return place.address_components?.find(c => c.types.includes(type))?.[nameType] || '';
    }

    const streetNumber = getAddressComponent('street_number');
    const route = getAddressComponent('route');

    form.setValue('addressLine1', `${streetNumber} ${route}`.trim(), { shouldValidate: true });
    form.setValue('city', getAddressComponent('locality') || getAddressComponent('administrative_area_level_2'), { shouldValidate: true });
    form.setValue('state', getAddressComponent('administrative_area_level_1'), { shouldValidate: true });
    form.setValue('pincode', getAddressComponent('postal_code'), { shouldValidate: true });
  };

  useEffect(() => {
    if (typeof window.google === 'undefined' || !autocompleteInputRef.current) {
      console.warn("Google Maps script not loaded, autocomplete disabled.");
      return;
    }

    if (autocompleteInputRef.current && !autocompleteInstanceRef.current) {
        autocompleteInstanceRef.current = new google.maps.places.Autocomplete(
            autocompleteInputRef.current,
            {
                componentRestrictions: { country: 'in' },
                fields: ['address_components', 'geometry'],
                types: ['address'],
            }
        );
        autocompleteInstanceRef.current.addListener('place_changed', handlePlaceChanged);
    }

    return () => {
        if (autocompleteInstanceRef.current) {
            google.maps.event.clearInstanceListeners(autocompleteInstanceRef.current);
            autocompleteInstanceRef.current = null;
        }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autocompleteInputRef.current]);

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
                <Input placeholder="House no, Building, Street" {...field} ref={el => {
                    field.ref(el);
                    autocompleteInputRef.current = el;
                }}/>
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
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="pincode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pincode</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 560001" {...field} />
                    </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Bengaluru" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
           <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>State</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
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
        
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : buttonText}
        </Button>
      </form>
    </Form>
  );
}
