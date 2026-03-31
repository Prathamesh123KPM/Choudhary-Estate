
import { Property, Service, Testimonial } from './types';
import jadeImg from './jade.jpg';
import eklavyaImg from './eklavya.jpg';
import prithviImg from './prithvi.jpg';
import jeevikaImg from './jeevika.jpg';
import decent from "./decent.jpeg";
import aumImg from './aum.jpg';
import aanganImg from './aangan.jpg';
import vatikaImg from './vatika.jpg';
import kiaraImg from './kiara.jpg';
import parshawnathImg from './parshawnath.png';

export const PROPERTIES: Property[] = [
  {
    id: 'p1',
    name: 'Jeevika Heights',
    location: 'Palghar West',
    priceRange: '1BHK: ₹20L+ | 2BHK: ₹33L+',
    configuration: ['1BHK', '2BHK'],
    reraNumber: 'P99000044556',
    imageUrl: jeevikaImg,
    description: 'Rising tall in the heart of Palghar West, Jeevika Heights offers a life of elevation and comfort with premium structural design.',
    amenities: ['Rooftop Garden', 'High-Speed Elevators', 'Rainwater Harvesting', 'CCTV Surveillance'],
    areaRange: '510 - 720 sq.ft.',
    isFeatured: true
  },
  {
    id: 'p2',
    name: 'Fia Eklavya',
    location: 'Palghar East',
    priceRange: '1RK: ₹16L (All Inclusive)',
    configuration: ['1RK'],
    reraNumber: 'P99000077889',
    imageUrl: eklavyaImg,
    description: 'Fia Eklavya is designed for the focused and ambitious, located in a quiet, serene educational hub of Palghar East.',
    amenities: ['Community Hall', 'Study Room', 'Kids Play Area', 'Ample Parking'],
    areaRange: '400 - 680 sq.ft.',
    isFeatured: true
  },
  {
    id: 'p3',
    name: 'Prithvi Anand',
    location: 'Mahim Road, Palghar',
    priceRange: '1BHK: ₹20L+ | 2BHK: ₹32L+ | 3BHK: ₹45L+',
    configuration: ['1BHK', '2BHK', '3BHK'],
    reraNumber: 'P99000033221',
    imageUrl: prithviImg,
    description: 'Experience true "Anand" or happiness in this budget-friendly yet thoughtfully designed residential project on Mahim Road.',
    amenities: ['Senior Citizen Corner', 'Temple', 'Gated Community', 'Fire Fighting System'],
    areaRange: '380 - 450 sq.ft.',
    isFeatured: false
  },
  {
    id: 'p4',
    name: 'Jade Garden',
    location: 'Palghar West',
    priceRange: '1BHK: ₹25L+ | 2BHK: ₹40L+',
    configuration: ['1BHK', '2BHK'],
    reraNumber: 'P99000099001',
    imageUrl: jadeImg,
    description: 'Luxury meets nature at Jade Garden. Featuring expansive green spaces and premium lifestyle amenities for the elite.',
    amenities: ['Private Garden', 'Mini Theater', 'Steam & Sauna', 'EV Charging Station'],
    areaRange: '850 - 1450 sq.ft.',
    isFeatured: true
  },
  {
    id: 'p5',
    name: 'Aum Residencies',
    location: 'Palghar',
    priceRange: '3BHK: ₹1.08Cr',
    configuration: ['3BHK'],
    reraNumber: 'P99000012345',
    imageUrl: aumImg,
    description: 'Aum Residencers offers a blend of modern living and serenity, perfect for families looking for a peaceful abode.',
    amenities: ['Garden', 'Parking', 'Security'],
    areaRange: '450 - 750 sq.ft.',
    isFeatured: false
  },
  {
    id: 'p6',
    name: 'Fia Aangan',
    location: 'Palghar',
    priceRange: '1BHK: ₹27L | 2BHK: ₹40L',
    configuration: ['1BHK', '2BHK'],
    reraNumber: 'P99000067890',
    imageUrl: aanganImg,
    description: 'Fia Aangan provides affordable housing with all essential amenities, making it an ideal choice for first-time buyers.',
    amenities: ['Community Hall', 'Play Area'],
    areaRange: '350 - 550 sq.ft.',
    isFeatured: false
  },
  {
    id: 'p7',
    name: 'Fia Orion Grande',
    location: 'Palghar',
    priceRange: '1BHK: ₹36L (All Inclusive)',
    configuration: ['1BHK'],
    reraNumber: 'P99000054321',
    imageUrl: jadeImg,
    description: 'Experience grandeur at Fia Orion Grande, featuring spacious apartments and top-notch facilities for a luxurious lifestyle.',
    amenities: ['Swimming Pool', 'Gym', 'Clubhouse'],
    areaRange: '800 - 1200 sq.ft.',
    isFeatured: true
  },
  {
    id: 'p8',
    name: 'Fia Vatika',
    location: 'Palghar',
    priceRange: '1BHK: ₹31L | 2BHK: ₹46.5L',
    configuration: ['1BHK', '2BHK'],
    reraNumber: 'P99000098765',
    imageUrl: vatikaImg,
    description: 'Fia Vatika is designed to bring you closer to nature with its beautiful landscaped gardens and open spaces.',
    amenities: ['Jogging Track', 'Yoga Deck'],
    areaRange: '500 - 800 sq.ft.',
    isFeatured: false
  },
  {
    id: 'p9',
    name: 'Kiara',
    location: 'Palghar',
    priceRange: '2BHK: ₹1Cr | 3BHK: ₹1.4Cr',
    configuration: ['2BHK', '3BHK'],
    reraNumber: 'P99000024680',
    imageUrl: kiaraImg,
    description: 'Kiara offers contemporary homes with smart layouts and modern fittings, ensuring a comfortable living experience.',
    amenities: ['CCTV', 'Lift', 'Power Backup'],
    areaRange: '480 - 720 sq.ft.',
    isFeatured: false
  },
  {
    id: 'p10',
    name: 'Decent Ceilo',
    location: 'Palghar',
    priceRange: '1BHK: ₹28L | 2BHK: ₹42L',
    configuration: ['1BHK', '2BHK'],
    reraNumber: 'P99000013579',
    imageUrl: decent,
    description: 'Decent Ceilo stands for quality and affordability, providing well-ventilated apartments in a prime location.',
    amenities: ['Water Supply', 'Parking'],
    areaRange: '400 - 600 sq.ft.',
    isFeatured: false
  },
  {
    id: 'p11',
    name: 'Paarshavnath',
    location: 'Palghar',
    priceRange: '1BHK: ₹13L',
    configuration: ['1BHK'],
    reraNumber: 'P99000086420',
    imageUrl: parshawnathImg,
    description: 'Paarshavnath is a premium residential project offering a harmonious blend of style, comfort, and convenience.',
    amenities: ['Temple', 'Garden', 'Security'],
    areaRange: '550 - 850 sq.ft.',
    isFeatured: true
  }

];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Property Buying Assistance',
    description: 'Expert guidance through the entire home-buying journey, from selection to registration.',
    icon: 'home'
  },
  {
    id: 's2',
    title: 'Investment Consultation',
    description: 'Data-driven insights to help you choose properties with high appreciation potential.',
    icon: 'trending-up'
  },
  {
    id: 's3',
    title: 'Home Loan Guidance',
    description: 'End-to-end support in securing home loans from top banks at competitive interest rates.',
    icon: 'banknote'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Sharma',
    role: 'IT Professional',
    quote: 'Choudhary Estate made our home-buying journey stress-free and transparent. Their local knowledge is unmatched.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't2',
    name: 'Sneha Patil',
    role: 'Teacher',
    quote: 'Found our dream 2BHK through them. The level of honesty and professionalism they provide is rare in real estate.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  }
];
