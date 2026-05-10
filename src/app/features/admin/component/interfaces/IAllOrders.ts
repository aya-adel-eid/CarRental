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

export interface Order {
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
  installments?: any[];
}

export interface Link {
  url?: any;
  label: string;
  page?: any;
  active: boolean;
}

export interface IAllOrders {
  current_page: number;
  data: Order[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Link[];
  next_page_url: string;
  path: string;
  per_page: number;
  prev_page_url?: any;
  to: number;
  total: number;
}
