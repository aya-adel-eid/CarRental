export interface User {
  name: string;
  email: string;
  role: string;
  wallet: string;
  updated_at: string;
  created_at: string;
  id: number;
}

export interface ILogUp {
  message: string;
  user: User;
  token: string;
}
