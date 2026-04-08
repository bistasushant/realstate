export interface Property {
  id: string;
  name: string;
  location: string;
  neighbourhood: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: PropertyType;
  badges: Badge[];
  availability?: string;
  updatedAgo?: string;
  verified?: boolean;
}

export type PropertyType = "apartment" | "villa" | "studio" | "townhouse" | "penthouse";

export type Badge = "Newly Listed" | "Great Value" | "Family Friendly" | "Premium" | "Furnished";

export type SortOption = "default" | "price-asc" | "price-desc" | "newest" | "best-value";

export interface Neighbourhood {
  id: string;
  name: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface FilterState {
  location: string;
  propertyType: string;
  budget: string;
  neighbourhood: string;
}
