import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, FileText, Leaf, ShoppingCart, Tractor } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    title: 'Marketplace',
    description: 'Buy and sell your produce directly.',
    icon: <ShoppingCart className="h-8 w-8 text-primary" />,
    href: '/marketplace',
  },
  {
    title: 'Contract Farming',
    description: 'Connect with businesses for contracts.',
    icon: <FileText className="h-8 w-8 text-primary" />,
    href: '/contract-farming',
  },
  {
    title: 'Pesticide Recommendations',
    description: 'Get AI-powered bio-pesticide suggestions.',
    icon: <Leaf className="h-8 w-8 text-primary" />,
    href: '/recommendations',
  },
  {
    title: 'Marathi Chatbot',
    description: 'Ask questions in Marathi and get help.',
    icon: <Bot className="h-8 w-8 text-primary" />,
    href: '/chat',
  },
];

const soilHealthData = {
  rating: 82,
  carbonFlux: 2.5,
};


export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex flex-col gap-8">
      <section className="relative -m-4 -mt-14 sm:-m-6 sm:-mt-16 h-[50vh] w-auto overflow-hidden rounded-b-lg">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground p-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
            Welcome to Krishi Sahayak
          </h1>
          <p className="mt-4 max-w-2xl text-lg sm:text-xl">
            Your trusted companion for modern, sustainable, and profitable farming.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/marketplace">Explore Marketplace</Link>
          </Button>
        </div>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Tractor className="h-6 w-6 text-primary" />
              <span>Farm Dashboard</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
             <Link href="/soil-health" className="block hover:no-underline">
              <Card className="hover:shadow-lg transition-shadow duration-300 bg-primary/10">
                <CardHeader>
                  <CardTitle className="text-lg font-headline">Soil Biological Health</CardTitle>
                </CardHeader>
                <CardContent className="flex items-baseline gap-4">
                  <p className="text-6xl font-bold text-primary">{soilHealthData.rating}</p>
                  <div className="flex flex-col">
                    <span className="text-xl text-muted-foreground">/ 100</span>
                    <span className="text-sm text-muted-foreground mt-1">Based on NIDR sensor data</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </CardContent>
        </Card>
      </section>

      <section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.title} className="block hover:no-underline">
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-medium font-headline">{feature.title}</CardTitle>
                  {feature.icon}
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
