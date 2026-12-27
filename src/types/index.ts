export type Role = 'admin' | 'employee';

export interface User {
  name: string;
  role: Role;
}

export interface Diamond {
  id: number;
  shape: string;
  carat: number;
  color: string;
  clarity: string;
  cut: string;
  price: number;
  status: 'available' | 'sold';
}

export interface Sale {
  id: number;
  diamondId: number;
  shape: string;
  carat: number;
  sellingPrice: number;
  soldBy: string;
  date: string;
}