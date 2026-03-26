export interface User {
  id: number;
  name: string;
  email: string;
  role: "ROLE_ADMIN" | "ROLE_USER";
  active: boolean;
  createdAt: string;
  updatedAt: string | null;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
  token: string;
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  adminUsers: number;
  newUsersThisMonth: number;
}

export interface ApiError {
  error: string;
}
