export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  is_active: boolean;
  created_at: string;
  name_en?: string;
  name_hi?: string;
  description_en?: string;
  description_hi?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price: number | null;
  category_id: string;
  images: string[];
  material: string;
  height: string;
  width: string;
  weight: string;
  is_featured: boolean;
  is_new_arrival: boolean;
  is_available: boolean;
  created_at: string;
  updated_at: string;
  name_en?: string;
  name_hi?: string;
  description_en?: string;
  description_hi?: string;
}

export interface BusinessSettings {
  business_name: string;
  logo: string;
  whatsapp_number: string;
  phone: string;
  address: string;
  google_maps_url: string;
  about_description: string;
  social_links: string;
  business_hours: string;
  about_description_en?: string;
  about_description_hi?: string;
}
