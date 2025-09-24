import { contractFarmingOpportunities } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function ContractFarmingPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Contract Farming</h1>
        <p className="text-muted-foreground">Explore farming contracts with leading agricultural businesses.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contractFarmingOpportunities.map((op) => (
          op.logo && <Card key={op.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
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
            <CardFooter>
              <Button className="w-full">Apply Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
