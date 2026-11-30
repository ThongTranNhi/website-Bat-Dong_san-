export interface CreatePropertyDto {
  title: string;
  category: string;
  propertyType: string;
  address: string;
  district: string;
  city: string;
  area: number;
  price: number;
  bedrooms?: number;
  bathrooms?: number;
  legalStatus?: string;
  amenities?: string[];
}

export interface PublicPropertyCardDto {
  id: string;
  title: string;
  developer: string;
  address: string;
  price: string;
  priceNum: number;
  priceSqm: string;
  area: string;
  rooms: string;
  status: string;
  promo: string;
  policy: string;
  thumbnail: string;
  photos: string[];
  floorplan: string;
}

export interface PublicPropertyDetailDto extends PublicPropertyCardDto {
  exactAddress: string;
  mapQuery: string;
  view?: string;
  door?: string;
  legal?: string;
  furnish?: string;
  floor?: string;
  fee?: string;
  desc: string[];
  amenities: string[];
  advisor: {
    name: string;
    phone: string;
    avatar: string;
    rating: string;
    deals: string;
  };
}
