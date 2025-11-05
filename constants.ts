
import { Service, Business, ServiceCategory } from './types';
import { CarIcon, ScissorsIcon, SparklesIcon, ZapIcon, BarberPoleIcon } from './components/Icons';

export const services: Service[] = [
  { category: ServiceCategory.CAR_WASH, icon: CarIcon },
  { category: ServiceCategory.WOMEN_HAIR_SALON, icon: ScissorsIcon },
  { category: ServiceCategory.MANICURE_PEDICURE, icon: SparklesIcon },
  { category: ServiceCategory.LASER_EPILATION, icon: ZapIcon },
  { category: ServiceCategory.BARBER, icon: BarberPoleIcon },
];

export const mockBusinesses: Business[] = [
  {
    id: 1,
    name: 'Parlak Oto Yıkama',
    category: ServiceCategory.CAR_WASH,
    rating: 4.8,
    reviewCount: 125,
    address: 'Sanayi Cd. No:1, İstanbul',
    phone: '0555 123 45 67',
    image: 'https://picsum.photos/seed/carwash1/400/300',
    location: { lat: 41.015137, lon: 28.979530 },
    availableSlots: [
      { date: 'Bugün', times: ['14:00', '14:30', '16:00'] },
      { date: 'Yarın', times: ['09:00', '10:30', '11:00', '15:00', '17:00'] },
    ],
  },
  {
    id: 2,
    name: 'Güzellik Salonu Elit',
    category: ServiceCategory.WOMEN_HAIR_SALON,
    rating: 4.9,
    reviewCount: 210,
    address: 'Bağdat Cd. No:2, İstanbul',
    phone: '0555 234 56 78',
    image: 'https://picsum.photos/seed/salon1/400/300',
    location: { lat: 40.9830, lon: 29.0280 },
    availableSlots: [
      { date: 'Bugün', times: ['15:00', '17:30'] },
      { date: 'Yarın', times: ['10:00', '11:00', '12:00', '14:00', '16:00'] },
    ],
  },
  {
    id: 3,
    name: 'Nail Art Studio',
    category: ServiceCategory.MANICURE_PEDICURE,
    rating: 4.7,
    reviewCount: 98,
    address: 'Nişantaşı Sk. No:3, İstanbul',
    phone: '0555 345 67 89',
    image: 'https://picsum.photos/seed/nails1/400/300',
    location: { lat: 41.0487, lon: 28.9859 },
    availableSlots: [
      { date: 'Yarın', times: ['11:30', '13:00', '14:30', '16:00'] },
    ],
  },
  {
    id: 4,
    name: 'Pürüzsüz Güzellik Lazer',
    category: ServiceCategory.LASER_EPILATION,
    rating: 5.0,
    reviewCount: 150,
    address: 'Levent Cd. No:4, İstanbul',
    phone: '0555 456 78 90',
    image: 'https://picsum.photos/seed/laser1/400/300',
    location: { lat: 41.0772, lon: 29.0101 },
    availableSlots: [
      { date: 'Bugün', times: ['18:00'] },
      { date: 'Yarın', times: ['10:00', '12:00', '14:00', '16:00'] },
    ],
  },
  {
    id: 5,
    name: 'Centilmen Berber',
    category: ServiceCategory.BARBER,
    rating: 4.6,
    reviewCount: 180,
    address: 'Kadıköy Rıhtım No:5, İstanbul',
    phone: '0555 567 89 01',
    image: 'https://picsum.photos/seed/barber1/400/300',
    location: { lat: 40.9904, lon: 29.0238 },
    availableSlots: [
      { date: 'Bugün', times: ['13:00', '13:30', '15:30'] },
      { date: 'Yarın', times: ['09:30', '10:00', '11:30', '12:00', '14:00', '16:30'] },
    ],
  },
  {
    id: 6,
    name: 'Modern Kesim Barber',
    category: ServiceCategory.BARBER,
    rating: 4.9,
    reviewCount: 250,
    address: 'Beşiktaş Çarşı No:6, İstanbul',
    phone: '0555 678 90 12',
    image: 'https://picsum.photos/seed/barber2/400/300',
    location: { lat: 41.0422, lon: 29.0067 },
    availableSlots: [
        { date: 'Yarın', times: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
    ],
  }
];
