// Complete TypeScript code here

export interface Order {
  orderNumber: string;
  date: string; // ISO 8601 date string
  total: number; // Total amount in currency
  status: OrderStatus;
}

export enum OrderStatus {
  Delivered = 'Delivered',
  Pending = 'Pending',
  Canceled = 'Canceled'
}

export interface PaginatedOrders {
  orders: Order[];
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
}