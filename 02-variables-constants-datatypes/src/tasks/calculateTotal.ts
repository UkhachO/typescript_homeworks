export const calculateTotal = (
  price: number,
  quantity: number,
  discount: number = 0
): number => {
  const base = price * quantity;
  const d = Math.min(Math.max(discount, 0), 1); 
  const total = base * (1 - d);
  return Number(total.toFixed(2));
};
