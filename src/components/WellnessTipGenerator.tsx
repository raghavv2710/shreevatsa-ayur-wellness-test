'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { WandSparkles, ShoppingCart, Info, HeartPulse, ShieldCheck, Leaf } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { generateWellnessTip } from '@/app/actions';
import type { GenerateWellnessTipContentOutput } from '@/ai/flows/generate-wellness-tip-content';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';
import { Separator } from './ui/separator';
import Link from 'next/link';

const formSchema = z.object({
  topic: z.string().min(3, { message: 'Please describe your health concern in a few words.' }),
  tone: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function WellnessTipGenerator() {
  const [generatedContent, setGeneratedContent] = useState<GenerateWellnessTipContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
      tone: 'informative',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setGeneratedContent(null);
    const result = await generateWellnessTip({ ...values, length: 'medium' }); // length is still in old schema
    setIsLoading(false);

    if (result.success && result.data) {
      setGeneratedContent(result.data as any);
    } else {
      toast({
        title: 'Generation Failed',
        description: result.error,
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">What's on your mind?</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'joint pain', 'trouble sleeping', 'acid reflux'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="tone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Tone</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a tone" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="informative">Informative</SelectItem>
                          <SelectItem value="friendly">Friendly</SelectItem>
                          <SelectItem value="professional">Professional</SelectItem>
                          <SelectItem value="inspirational">Inspirational</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                <WandSparkles className="mr-2 h-4 w-4" />
                {isLoading ? 'Generating Advice...' : 'Get AI Wellness Advice'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
         <Card>
            <CardContent className="p-6 space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Separator className="my-4" />
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-full" />
            </CardContent>
         </Card>
      )}

      {generatedContent && !isLoading &&(
        <div className="space-y-6">
            <div className="text-center">
                 <h2 className="font-headline text-3xl font-bold text-primary">{generatedContent.title}</h2>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                        <HeartPulse />
                        Understanding the Cause
                    </CardTitle>
                </CardHeader>
                <CardContent>
                     <p className="text-muted-foreground">{generatedContent.causation}</p>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                       <Leaf />
                        Home Remedies & Care
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2">
                        {generatedContent.remedies.split('\n').map((item, index) => item.trim() && <li key={index}>{item.replace(/^-/, '').trim()}</li>)}
                    </ul>
                </CardContent>
            </Card>
            
            <Card className="bg-primary/5 border-primary/20">
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-2xl text-accent">
                        <ShieldCheck />
                        Product Recommendations
                    </CardTitle>
                </CardHeader>
                 <CardContent className="space-y-4">
                     {generatedContent.productSuggestions.map(suggestion => (
                         <Card key={suggestion.slug} className="bg-background shadow-md">
                            <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
                                <div className="flex-grow">
                                    <h4 className="font-bold text-lg text-primary">{suggestion.name}</h4>
                                    <p className="text-sm text-muted-foreground mt-1">{suggestion.reason}</p>
                                </div>
                                <div className="flex-shrink-0 mt-3 sm:mt-0">
                                     <Button asChild>
                                        <Link href={`/products/${suggestion.slug}`}>
                                            <ShoppingCart className="mr-2 h-4 w-4" />
                                            View Product
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                         </Card>
                     ))}
                 </CardContent>
            </Card>

            <Card className="text-center bg-muted/50">
                <CardContent className="p-6">
                    <Info className="mx-auto h-8 w-8 text-primary mb-3" />
                     <p className="text-foreground font-semibold max-w-2xl mx-auto">{generatedContent.cta}</p>
                     <Button asChild variant="link" className="mt-2 text-lg">
                         <Link href="/contact">Contact Us For More</Link>
                     </Button>
                </CardContent>
            </Card>

        </div>
      )}
    </div>
  );
}
