'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/navigation';
import { LogOut, Tractor, ShoppingCart, BarChart, Leaf } from 'lucide-react';

// Mock data for the farmer's profile
const farmerData = {
  name: 'Ram Prasad',
  initials: 'RP',
  email: 'ram.prasad@example.com',
  avatarUrl: 'https://picsum.photos/seed/farmer/100/100',
  recentSales: [
    { id: 1, item: 'Organic Tomatoes', amount: '₹2400', date: '2024-07-20' },
    { id: 2, item: 'Golden Wheat', amount: '₹50000', date: '2024-07-18' },
  ],
  soilHealth: {
    rating: 82,
    carbonFlux: 2.5,
  },
  cropRecommendations: [
    'Consider planting legumes to improve nitrogen levels.',
    'Rotate crops to prevent soil-borne diseases.',
  ]
};

export default function ProfilePage() {
  const t = useTranslations('ProfilePage');
  const router = useRouter();

  const handleLogout = () => {
    // In a real app, you'd handle logout logic here
    console.log('User logged out');
    router.push('/login');
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline">{t('title')}</h1>
          <p className="text-muted-foreground">{t('description')}</p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          {t('logoutButton')}
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={farmerData.avatarUrl} alt={farmerData.name} data-ai-hint="farmer portrait" />
            <AvatarFallback>{farmerData.initials}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl">{farmerData.name}</CardTitle>
            <CardDescription>{farmerData.email}</CardDescription>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShoppingCart className="h-5 w-5" />{t('recentSales')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {farmerData.recentSales.map(sale => (
                <li key={sale.id} className="flex justify-between items-center text-sm p-2 rounded-md hover:bg-muted">
                  <span>{sale.item}</span>
                  <span className="font-mono">{sale.amount}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Tractor className="h-5 w-5" />{t('soilHealth')}</CardTitle>
          </CardHeader>
          <CardContent className="flex items-baseline gap-4">
            <p className="text-6xl font-bold text-primary">{farmerData.soilHealth.rating}</p>
            <div className="flex flex-col">
              <span className="text-xl text-muted-foreground">/ 100</span>
              <span className="text-sm text-muted-foreground mt-1">{t('soilHealthRating')}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Leaf className="h-5 w-5" />{t('cropRecommendations')}</CardTitle>
          </CardHeader>
          <CardContent>
             <ul className="space-y-2 list-disc pl-5 text-sm">
                {farmerData.cropRecommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                ))}
             </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
