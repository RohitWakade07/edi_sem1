'use client';
import { marketplaceItems } from '@/lib/data';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export default function MarketplacePage() {
  const t = useTranslations('MarketplacePage');
  const { toast } = useToast();

  const sellFormSchema = z.object({
    productName: z.string().min(2, { message: 'Product name must be at least 2 characters.' }),
    price: z.string().min(1, { message: 'Please enter a price.' }),
    sellerName: z.string().min(2, { message: 'Seller name must be at least 2 characters.' }),
  });

  const requestFormSchema = z.object({
    productName: z.string().min(2, { message: 'Product name must be at least 2 characters.' }),
  });

  type SellFormValues = z.infer<typeof sellFormSchema>;
  type RequestFormValues = z.infer<typeof requestFormSchema>;

  const sellForm = useForm<SellFormValues>({
    resolver: zodResolver(sellFormSchema),
    defaultValues: { productName: '', price: '', sellerName: '' },
  });

  const requestForm = useForm<RequestFormValues>({
    resolver: zodResolver(requestFormSchema),
    defaultValues: { productName: '' },
  });

  const onSellSubmit = (data: SellFormValues) => {
    console.log('Sell form submitted:', data);
    toast({
      title: 'Product Listed!',
      description: 'Your product has been successfully listed for sale.',
    });
    sellForm.reset();
  };
  
  const onRequestSubmit = (data: RequestFormValues) => {
    console.log('Request form submitted:', data);
    toast({
      title: 'Request Submitted!',
      description: 'Your request for a product has been submitted.',
    });
    requestForm.reset();
  };

  const handleBuyNow = (itemName: string) => {
     toast({
      title: 'Purchase Successful!',
      description: `You have successfully purchased ${itemName}.`,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
        <div className="flex gap-4 mt-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Sell Your Product</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Sell a Product</DialogTitle>
                <DialogDescription>
                  Fill in the details below to list your product on the marketplace.
                </DialogDescription>
              </DialogHeader>
              <Form {...sellForm}>
                <form onSubmit={sellForm.handleSubmit(onSellSubmit)} className="space-y-4">
                  <FormField control={sellForm.control} name="productName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl><Input placeholder="e.g., Organic Apples" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={sellForm.control} name="price" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price</FormLabel>
                      <FormControl><Input placeholder="e.g., ₹150/kg" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={sellForm.control} name="sellerName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name</FormLabel>
                      <FormControl><Input placeholder="Enter your name" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <DialogClose asChild>
                    <Button type="submit">List Product</Button>
                  </DialogClose>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
           <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Request a Product</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Request a Product</DialogTitle>
                <DialogDescription>
                  Can't find what you're looking for? Request it here.
                </DialogDescription>
              </DialogHeader>
              <Form {...requestForm}>
                <form onSubmit={requestForm.handleSubmit(onRequestSubmit)} className="space-y-4">
                  <FormField control={requestForm.control} name="productName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl><Input placeholder="e.g., Fresh Strawberries" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <DialogClose asChild>
                    <Button type="submit">Submit Request</Button>
                  </DialogClose>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {marketplaceItems.map((item) => (
          item.image && <Card key={item.id} className="overflow-hidden flex flex-col group">
            <div className="p-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image.imageUrl}
                  alt={item.name}
                  data-ai-hint={item.image.imageHint}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            <CardContent className="p-4 flex-grow">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-sm text-muted-foreground">{t('soldBy', { seller: item.seller })}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between items-center">
              <p className="font-bold text-lg text-primary">{item.price}</p>
              <Button onClick={() => handleBuyNow(item.name)}>{t('buyNow')}</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
