import type { Order, OrderStatus } from '../types';

export const orders: Order[] = [
  { orderId: 'A-1001', amount: 120.5, status: 'pending' },
  { orderId: 'A-1002', amount: 80, status: 'shipped' },
  { orderId: 'A-1003', amount: 199.99, status: 'delivered' },
  { orderId: 'A-1004', amount: 55.25, status: 'pending' },
];

export const filterOrdersByStatus = (
  list: Order[],
  status: OrderStatus
): Order[] => list.filter((o) => o.status === status);
