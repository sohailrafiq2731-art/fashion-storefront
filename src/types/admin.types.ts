export interface DashboardStatistics {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  totalSuppliers: number;
  totalSales: number;
}

export interface OrderStatistics {
  pending: number;
  delivered: number;
  cancelled: number;
}

export interface RecentOrder {
  id: number;
  orderNumber: string;
  totalAmount: number;
  discountAmount: number;
  finalAmount: number;
  status: string;
  createdAt: string;
  userId: number;
}

export interface MonthlySale {
  month: number;
  totalSales: number;
}

export interface DashboardResponse {
  success: boolean;
  message: string;
  data: {
    statistics: DashboardStatistics;
    orderStatistics: OrderStatistics;
    recentOrders: RecentOrder[];
    monthlySales: MonthlySale[];
  };
}

export interface AdminUser {
  id: number;
  fullName: string;
  email: string;
  role: string;
  status: string;
  isActive: boolean;
  createdAt: string;
}

export interface UsersResponse {
  success: boolean;
  message: string;
  data: AdminUser[];
  pagination: {
    totalUsers: number;
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}