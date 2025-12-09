export interface User {
  id?: number;
  username: string;
  password?: string;
}

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  userId?: number;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user?: User;
  accessToken?: string;
  refreshToken?: string;
}