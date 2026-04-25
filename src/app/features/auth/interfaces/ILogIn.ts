export interface User {
  id: number;
  name: string;
  email: string;
  phone?: any;
  country?: any;
  wallet: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface ILogIn {
  message: string;
  user: User;
  token: string;
}
