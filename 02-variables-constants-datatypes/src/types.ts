export type OrderStatus = 'pending' | 'shipped' | 'delivered';

export interface Order {
  orderId: string;
  amount: number;
  status: OrderStatus;
}
export type ProductInfo = [string, number, number];

export type Inventory = Record<string, number>;

export type Id = string | number;
