'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cropRecommendation, type CropRecommendationOutput } from '@/ai/flows/crop-recommendation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Zap, Droplets, Sun, BrainCircuit, Tractor } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { useTranslations } from 'next-intl';

// Fictional 'Leaf' icon for nutrients
const Leaf = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M11 20A7 7 0 0 1 4 13V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a7 7 0 0 1-7 7Z"/><path d="M12 4c-1.5 0-3 1.5-3 3v1h6V7c0-1.5-1.5-3-3-3Z"/></svg>
  );
  

const soilHealthData = {
  rating: 82,
  carbonFlux: 2.5,
  moisture: 45,
  nutrients: 70,
  sunlight: 90,
};

export default function SoilHealthPage() {
  const t = useTranslations('SoilHealthPage');
  const [recommendation, setRecommendation] = useState<CropRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const healthMetrics = [
    { name: t('carbonFlux'), value: `${soilHealthData.carbonFlux} µmol/m²/s`, description: t('carbonFluxDescription'), icon: Zap },
    { name: t('moistureLevel'), value: `${soilHealthData.moisture}%`, description: t('moistureLevelDescription'), icon: Droplets },
    { name: t('nutrientContent'), value: `${soilHealthData.nutrients}/100`, description: t('nutrientContentDescription'), icon: Leaf },
    { name: t('sunlightExposure'), value: `${soilHealthData.sunlight}%`, description: t('sunlightExposureDescription'), icon: Sun },
  ];
  
  const formSchema = z.object({
    weather: z.string().min(2, { message: t('validation_weather_min') }),
    rainfall: z.string().min(2, { message: t('validation_rainfall_min') }),
    soilType: z.string().min(2, { message: t('validation_soilType_min') }),
    nitrogen: z.coerce.number().min(0, { message: t('validation_number_min') }),
    phosphorus: z.coerce.number().min(0, { message: t('validation_number_min') }),
    potassium: z.coerce.number().min(0, { message: t('validation_number_min') }),
  });
  
  type FormValues = z.infer<typeof formSchema>;


  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      weather: '',
      rainfall: '',
      soilType: '',
      nitrogen: 0,
      phosphorus: 0,
      potassium: 0,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await cropRecommendation(data);
      setRecommendation(result);
    } catch (error) {
      console.error('Error fetching crop recommendation:', error);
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
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Tractor className="h-6 w-6" />
            {t('overallHealthIndex')}
          </CardTitle>
          <CardDescription>{t('healthIndexDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-bold text-primary">{soilHealthData.rating}</span>
            <span className="text-2xl text-muted-foreground">/ 100</span>
          </div>
          <Progress value={soilHealthData.rating} className="w-full h-4" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {healthMetrics.map((metric) => (
          <Card key={metric.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t('cropRecSystem')}</CardTitle>
          <CardDescription>{t('cropRecSystemDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="weather" render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form_weather')}</FormLabel>
                  <FormControl><Input placeholder={t('form_weather_placeholder')} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="rainfall" render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form_rainfall')}</FormLabel>
                  <FormControl><Input placeholder={t('form_rainfall_placeholder')} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="soilType" render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form_soilType')}</FormLabel>
                  <FormControl><Input placeholder={t('form_soilType_placeholder')} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="grid grid-cols-3 gap-4">
                <FormField control={form.control} name="nitrogen" render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form_nitrogen')}</FormLabel>
                    <FormControl><Input type="number" placeholder={t('form_nitrogen_placeholder')} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="phosphorus" render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form_phosphorus')}</FormLabel>
                    <FormControl><Input type="number" placeholder={t('form_phosphorus_placeholder')} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="potassium" render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('form_potassium')}</FormLabel>
                    <FormControl><Input type="number" placeholder={t('form_potassium_placeholder')} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t('gettingRecommendation')}</> : <><BrainCircuit className="mr-2 h-4 w-4" /> {t('getRecommendation')}</>}
              </Button>
            </form>
          </Form>
           <div className="flex items-center justify-center min-h-[200px] md:min-h-full rounded-lg bg-muted/50 p-4">
            {isLoading && (
              <div className="flex flex-col items-center gap-4 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">{t('aiAnalyzing')}</p>
              </div>
            )}
             {!isLoading && !recommendation && (
                <div className="text-center text-muted-foreground">
                    <p>{t('recommendationPlaceholder')}</p>
                </div>
            )}
            {recommendation && (
              <Card className="w-full bg-background animate-in fade-in-50">
                <CardHeader>
                  <CardTitle className="font-headline text-primary">{t('aiCropRecommendation')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap leading-relaxed">{recommendation.recommendation}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
