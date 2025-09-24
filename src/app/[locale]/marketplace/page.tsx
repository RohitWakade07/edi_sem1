'use client';
import { marketplaceItems } from '@/lib/data';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function MarketplacePage() {
  const t = useTranslations('MarketplacePage');

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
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
              <Button>{t('buyNow')}</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
