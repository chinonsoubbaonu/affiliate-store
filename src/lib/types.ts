export type Category = {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  price: number | null;
  previous_price: number | null;
  currency: string;
  brand: string;
  rating: number | null;
  category_slug: string | null;
  retailer: string;
  affiliate_url: string;
  product_url: string;
  group_key: string;
  featured: boolean;
  active: boolean;
  created_at: string;
  updated_at: string;
};
