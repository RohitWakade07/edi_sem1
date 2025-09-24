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
import { useTranslations } from 'next-intl';

export default function ContractFarmingPage() {
  const t = useTranslations('ContractFarmingPage');
  const { toast } = useToast();

  const formSchema = z.object({
    name: z.string().min(2, { message: t('validation_name_min') }),
    phone: z.string().regex(/^\d{10}$/, { message: t('validation_phone_regex') }),
    landSize: z.string().min(1, { message: t('validation_landSize_min') }),
  });

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', phone: '', landSize: '' },
  });

  const onSubmit = (data: FormValues) => {
    console.log('Application submitted:', data);
    toast({
      title: t('toast_success_title'),
      description: t('toast_success_description'),
    });
    form.reset();
  };
  
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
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
                    <p className="text-xs text-muted-foreground mt-1">{t('duration', { duration: op.duration })}</p>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm">{op.description}</p>
                </CardContent>
                <CardFooter className="flex-col items-stretch gap-2">
                  <DialogTrigger asChild>
                    <Button className="w-full">{t('applyNow')}</Button>
                  </DialogTrigger>
                </CardFooter>
              </Card>

              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>{t('dialogTitle', { crop: op.crop })}</DialogTitle>
                  <DialogDescription>
                    {t('dialogDescription', { company: op.company })}
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('form_fullName')}</FormLabel>
                          <FormControl>
                            <Input placeholder={t('form_fullName_placeholder')} {...field} />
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
                          <FormLabel>{t('form_phone')}</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder={t('form_phone_placeholder')} {...field} />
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
                          <FormLabel>{t('form_landSize')}</FormLabel>
                          <FormControl>
                            <Input placeholder={t('form_landSize_placeholder')} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <DialogClose asChild>
                      <Button type="submit">{t('submitApplication')}</Button>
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
