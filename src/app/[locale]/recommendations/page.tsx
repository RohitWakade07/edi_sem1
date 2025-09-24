'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { bioPesticideRecommendation, type BioPesticideRecommendationOutput } from '@/ai/flows/bio-pesticide-recommendation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTranslations } from 'next-intl';

export default function RecommendationsPage() {
  const t = useTranslations('RecommendationsPage');
  const [recommendation, setRecommendation] = useState<BioPesticideRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const formSchema = z.object({
    crop: z.string().min(2, { message: t('validation_crop_min') }),
    pestsOrDiseases: z.string().min(2, { message: t('validation_pests_min') }),
    region: z.string().min(2, { message: t('validation_region_min') }),
  });
  
  type FormValues = z.infer<typeof formSchema>;


  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crop: '',
      pestsOrDiseases: '',
      region: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await bioPesticideRecommendation(data);
      setRecommendation(result);
    } catch (error) {
      console.error('Error fetching recommendation:', error);
      toast({
        variant: 'destructive',
        title: t('error_toast_title'),
        description: t('error_toast_description'),
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t('title')}</CardTitle>
          <CardDescription>
            {t('description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="crop"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form_crop')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('form_crop_placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="pestsOrDiseases"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form_pests')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('form_pests_placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="region"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form_region')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('form_region_placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('gettingRecommendation')}
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    {t('getRecommendation')}
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div className="flex items-center justify-center min-h-[300px] md:min-h-full md:mt-0 mt-4">
        {isLoading && (
          <div className="flex flex-col items-center gap-4 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">{t('aiThinking')}</p>
          </div>
        )}
        {recommendation && (
          <Card className="w-full bg-primary/10 animate-in fade-in-50">
            <CardHeader>
              <CardTitle className="font-headline">{t('aiRecommendation')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap leading-relaxed">{recommendation.recommendation}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
