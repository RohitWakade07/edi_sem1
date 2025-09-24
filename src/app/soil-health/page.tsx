import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tractor, Zap, Droplets, Sun } from 'lucide-react';

const soilHealthData = {
  rating: 82,
  carbonFlux: 2.5,
  moisture: 45,
  nutrients: 70,
  sunlight: 90,
};

const healthMetrics = [
  {
    name: 'Carbon Flux',
    value: `${soilHealthData.carbonFlux} µmol/m²/s`,
    description: 'Rate of CO2 exchange',
    icon: Zap,
  },
  {
    name: 'Moisture Level',
    value: `${soilHealthData.moisture}%`,
    description: 'Water content in soil',
    icon: Droplets,
  },
  {
    name: 'Nutrient Content',
    value: `${soilHealthData.nutrients}/100`,
    description: 'Availability of key nutrients',
    icon: Leaf,
  },
   {
    name: 'Sunlight Exposure',
    value: `${soilHealthData.sunlight}%`,
    description: 'Daily light integral',
    icon: Sun,
  },
]

export default function SoilHealthPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Soil Biological Health</h1>
        <p className="text-muted-foreground">Detailed analysis from your NIDR sensor data.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Tractor className="h-6 w-6" />
            Overall Health Score
          </CardTitle>
          <CardDescription>
            A rating from 0 to 100 indicating the biological vitality of your soil.
          </CardDescription>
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
    </div>
  );
}

// Fictional 'Leaf' icon for nutrients
const Leaf = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M11 20A7 7 0 0 1 4 13V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a7 7 0 0 1-7 7Z"/><path d="M12 4c-1.5 0-3 1.5-3 3v1h6V7c0-1.5-1.5-3-3-3Z"/></svg>
);
