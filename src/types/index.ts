export interface EggPrice {
  id: string;
  name: string;
  priceWithoutVAT: number;
  priceWithVAT: number;
  dateRange: string;
}

export interface CompanyInfo {
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
}
