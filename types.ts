
export type FlatType = '1RK' | '1BHK' | '2BHK' | '3BHK';

export interface Property {
  id: string;
  name: string;
  location: string;
  priceRange: string;
  configuration: FlatType[];
  reraNumber: string;
  imageUrl: string;
  description: string;
  amenities: string[];
  areaRange: string;
  isFeatured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  imageUrl: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  requirement: string;
  message: string;
}
