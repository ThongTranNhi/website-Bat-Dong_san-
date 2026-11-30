// Interface contracts export
export interface PublicPropertySummary {
  id: string;
  title: string;
  slug: string;
  price: string;
  area: string;
  location: string;
  thumbnail: string;
  bedrooms?: number;
  bathrooms?: number;
  // NOTE: Strictly no owner phone, email or private PII
}
