export interface OrderDetails {
  id: number;
  user_id: number;
  car_id: number;
  delivery_date: string;
  receiving_date: string;
  days: number;
  total_price: string;
  points: number;
  payment_type: string;
  payment_status: string;
  order_type: string;
  created_at: string;
  updated_at: string;
  user: User;
  car: Car;
  installments: any[];
}

export interface Car {
  id: number;
  name: string;
  brand: string;
  model: string;
  kilometers: number;
  price_per_day: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  country: string;
  wallet: string;
  role: string;
  created_at: string;
  updated_at: string;
}
