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
  car: Car;
}

export interface Data {
  id: number;
  order_id: number;
  amount: string;
  due_date: string;
  status: string;
  paid_at?: any;
  created_at: string;
  updated_at: string;
  order: Order;
}

export interface Link {
  url?: any;
  label: string;
  page?: any;
  active: boolean;
}

export interface IInstallments {
  current_page: number;
  data: Data[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Link[];
  next_page_url?: any;
  path: string;
  per_page: number;
  prev_page_url?: any;
  to: number;
  total: number;
}
