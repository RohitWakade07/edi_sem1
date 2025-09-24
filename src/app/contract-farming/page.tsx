'use client';
import { contractFarmingOpportunities } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  phone: z.string().regex(/^\d{10}$/, { message: 'Please enter a valid 10-digit phone number.' }),
  landSize: z.string().min(1, { message: 'Please enter your land size.' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContractFarmingPage() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', phone: '', landSize: '' },
  });

  const onSubmit = (data: FormValues) => {
    console.log('Application submitted:', data);
    toast({
      title: 'Application Submitted!',
      description: 'Your application has been sent successfully.',
    });
    form.reset();
  };
  
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Contract Farming</h1>
        <p className="text-muted-foreground">Explore farming contracts with leading agricultural businesses.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contractFarmingOpportunities.map(op => (
          op.logo && (
            <Dialog key={op.id}>
              <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-start gap-4">
                  <Image
                    src={op.logo.imageUrl}
                    alt={`${op.company} logo`}
                    data-ai-hint={op.logo.imageHint}
                    width={64}
                    height={64}
                    className="rounded-lg border"
                  />
                  <div>
                    <CardTitle>{op.crop}</CardTitle>
                    <CardDescription>with {op.company}</CardDescription>
                    <p className="text-xs text-muted-foreground mt-1">Duration: {op.duration}</p>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm">{op.description}</p>
                </CardContent>
                <CardFooter className="flex-col items-stretch gap-2">
                  <DialogTrigger asChild>
                    <Button className="w-full">Apply Now</Button>
                  </DialogTrigger>
                </CardFooter>
              </Card>

              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Apply for {op.crop} Contract</DialogTitle>
                  <DialogDescription>
                    Submit your details to apply for the contract with {op.company}.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your full name" {...field} />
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
                            <Input type="tel" placeholder="10-digit mobile number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="landSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Land Size (in acres)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 5 acres" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <DialogClose asChild>
                      <Button type="submit">Submit Application</Button>
                    </DialogClose>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          )
        ))}
      </div>
    </div>
  );
}
