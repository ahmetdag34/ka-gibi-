
export enum UserRole {
  CUSTOMER = 'customer',
  BUSINESS = 'business',
}

export enum ServiceCategory {
  CAR_WASH = 'Oto Yıkama',
  WOMEN_HAIR_SALON = "Kadın Kuaförü",
  MANICURE_PEDICURE = "Manikür & Pedikür",
  LASER_EPILATION = "Lazer Epilasyon",
  BARBER = "Berber",
}

export interface Service {
  category: ServiceCategory;
  icon: React.ElementType;
}

export interface Business {
  id: number;
  name: string;
  category: ServiceCategory;
  rating: number;
  reviewCount: number;
  address: string;
  phone: string;
  image: string;
  location: {
    lat: number;
    lon: number;
  };
  availableSlots: {
    date: string;
    times: string[];
  }[];
}
