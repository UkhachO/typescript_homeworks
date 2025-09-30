import { calculateTotal } from './tasks/calculateTotal';
import { displayId } from './tasks/displayId';
import { orders, filterOrdersByStatus } from './tasks/orders';
import { updateStock } from './tasks/updateStock';

import type { Id, Inventory, ProductInfo } from './types';

console.log('--- Task 1 ---');
console.log('total (no discount):', calculateTotal(100, 2));
console.log('total (discount 0.1):', calculateTotal(100, 2, 0.1)); 

console.log('\n--- Task 2 ---');
const id1: Id = 'abc123';
const id2: Id = 42;
displayId(id1);
displayId(id2); 

console.log('\n--- Task 3 ---');
console.log('pending:', filterOrdersByStatus(orders, 'pending'));
console.log('shipped:', filterOrdersByStatus(orders, 'shipped'));
console.log('delivered:', filterOrdersByStatus(orders, 'delivered'));

console.log('\n--- Task 4 ---');
const inventory: Inventory = { Phone: 10, Laptop: 3 };
const p1: ProductInfo = ['Phone', 999, +5];
const p2: ProductInfo = ['Tablet', 399, +2]; 
const p3: ProductInfo = ['Laptop', 1299, -1]; 

updateStock(inventory, p1);
updateStock(inventory, p2);
updateStock(inventory, p3);
console.log('inventory:', inventory);
