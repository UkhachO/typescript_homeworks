import type { Inventory, ProductInfo } from '../types';

export const updateStock = (
  inventory: Inventory,
  productInfo: ProductInfo
): Inventory => {
  const [name, _price, deltaQty] = productInfo;
  const current = inventory[name] ?? 0;
  inventory[name] = current + deltaQty;
  return inventory;
};
