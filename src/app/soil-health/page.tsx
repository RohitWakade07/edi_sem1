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

// Fictional 'Leaf' icon for nutrients
const Leaf = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M11 20A7 7 0 0 1 4 13V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a7 7 0 0 1-7 7Z"/><path d="M12 4c-1.5 0-3 1.5-3 3v1h6V7c0-1.5-1.5-3-3-3Z"/></svg>
  );
  

const soilHealthData = {
  rating: 82,
  carbonFlux: 2.5,
  moisture: 45,
  nutrients: 70,
  sunlight: 90,
};

const healthMetrics = [
  { name: 'Carbon Flux', value: `${soilHealthData.carbonFlux} µmol/m²/s`, description: 'Rate of CO2 exchange', icon: Zap },
  { name: 'Moisture Level', value: `${soilHealthData.moisture}%`, description: 'Water content in soil', icon: Droplets },
  { name: 'Nutrient Content', value: `${soilHealthData.nutrients}/100`, description: 'Availability of key nutrients', icon: Leaf },
  { name: 'Sunlight Exposure', value: `${soilHealthData.sunlight}%`, description: 'Daily light integral', icon: Sun },
];

const formSchema = z.object({
  weather: z.string().min(2, { message: 'Weather is required.' }),
  rainfall: z.string().min(2, { message: 'Rainfall is required.' }),
  soilType: z.string().min(2, { message: 'Soil type is required.' }),
  nitrogen: z.coerce.number().min(0, { message: 'Must be a positive number.' }),
  phosphorus: z.coerce.number().min(0, { message: 'Must be a positive number.' }),
  potassium: z.coerce.number().min(0, { message: 'Must be a positive number.' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function SoilHealthPage() {
  const [recommendation, setRecommendation] = useState<CropRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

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
        title: 'Error',
        description: 'Failed to get recommendation. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Soil Biological Health & Crop Recommendation</h1>
        <p className="text-muted-foreground">Analyze your soil's health and get AI-powered crop suggestions.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Tractor className="h-6 w-6" />
            Overall Soil Health Index
          </CardTitle>
          <CardDescription>A rating from 0 to 100 indicating the biological vitality of your soil, based on NIDR sensor data.</CardDescription>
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
          <CardTitle className="font-headline">Crop Recommendation System</CardTitle>
          <CardDescription>Enter your farm's conditions to receive a tailored crop recommendation from our AI.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="weather" render={({ field }) => (
                <FormItem>
                  <FormLabel>Weather Forecast</FormLabel>
                  <FormControl><Input placeholder="e.g., Sunny, Partial Clouds" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="rainfall" render={({ field }) => (
                <FormItem>
                  <FormLabel>Rainfall</FormLabel>
                  <FormControl><Input placeholder="e.g., 150mm, High" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="soilType" render={({ field }) => (
                <FormItem>
                  <FormLabel>Soil Type</FormLabel>
                  <FormControl><Input placeholder="e.g., Loamy, Alluvial" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="grid grid-cols-3 gap-4">
                <FormField control={form.control} name="nitrogen" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nitrogen (N)</FormLabel>
                    <FormControl><Input type="number" placeholder="e.g., 90" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="phosphorus" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phosphorus (P)</FormLabel>
                    <FormControl><Input type="number" placeholder="e.g., 45" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="potassium" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Potassium (K)</FormLabel>
                    <FormControl><Input type="number" placeholder="e.g., 65" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Getting Recommendation...</> : <><BrainCircuit className="mr-2 h-4 w-4" /> Get Recommendation</>}
              </Button>
            </form>
          </Form>
           <div className="flex items-center justify-center min-h-[200px] md:min-h-full rounded-lg bg-muted/50 p-4">
            {isLoading && (
              <div className="flex flex-col items-center gap-4 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Our AI expert is analyzing your data...</p>
              </div>
            )}
             {!isLoading && !recommendation && (
                <div className="text-center text-muted-foreground">
                    <p>Your crop recommendation will appear here.</p>
                </div>
            )}
            {recommendation && (
              <Card className="w-full bg-background animate-in fade-in-50">
                <CardHeader>
                  <CardTitle className="font-headline text-primary">AI Crop Recommendation</CardTitle>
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
