import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

export const marketplaceItems = [
  {
    id: 1,
    name: 'Organic Tomatoes',
    price: '₹120/kg',
    seller: 'Ram Prasad',
    image: findImage('tomatoes'),
  },
  {
    id: 2,
    name: 'Golden Wheat',
    price: '₹2500/quintal',
    seller: 'Sita Devi',
    image: findImage('wheat'),
  },
  {
    id: 3,
    name: 'Sweet Corn',
    price: '₹80/dozen',
    seller: 'Lakshman Singh',
    image: findImage('corn'),
  },
  {
    id: 4,
    name: 'Himalayan Potatoes',
    price: '₹90/kg',
    seller: 'Gita Kumari',
    image: findImage('potatoes'),
  },
];

export const contractFarmingOpportunities = [
  {
    id: 1,
    company: 'AgriCorp Inc.',
    crop: 'Basmati Rice',
    duration: '6 months',
    description: 'Looking for farmers to cultivate high-quality basmati rice for export. Seeds and technical support provided.',
    logo: findImage('company-a'),
  },
  {
    id: 2,
    company: 'FreshHarvest Foods',
    crop: 'Organic Broccoli',
    duration: '4 months',
    description: 'Contract for organic broccoli cultivation. Guaranteed buy-back at market premium rates.',
    logo: findImage('company-b'),
  },
  {
    id: 3,
    company: 'GrainTraders Ltd.',
    crop: 'Milling Wheat',
    duration: '1 year',
    description: 'Long-term contract for high-yield milling wheat. Attractive pricing and logistics support.',
    logo: findImage('company-c'),
  },
];
