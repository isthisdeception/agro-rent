export type Category = 'সব' | 'জমি চাষ' | 'ফসল কাটা' | 'সেচ' | 'স্প্রে';

export interface User {
  name: string;
  role: string;
  mobile: string;
}

export interface Equipment {
  id: string;
  name: string;
  category: Exclude<Category, 'সব'>;
  owner: string;
  district: string;
  ratePerHour: number;
  operatorFee: number;
  rating: number;
  available: boolean;
  specs: string;
}

export interface Booking {
  id: string;
  equipmentId: string;
  equipmentName: string;
  district: string;
  hours: number;
  withOperator: boolean;
  totalCost: number;
  bookedAt: string;
}
