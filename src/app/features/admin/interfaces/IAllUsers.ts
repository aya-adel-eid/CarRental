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
  orders?: string[];
}

export interface Link {
  url?: any;
  label: string;
  page?: any;
  active: boolean;
}

export interface IAllUsers {
  current_page: number;
  data: User[];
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
