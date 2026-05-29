export interface CartItemData {
  price: number;
  quantity: number;
}

export const SHIPPING_THRESHOLD = 500;
export const SHIPPING_COST = 25;

export function calcSubtotal(items: CartItemData[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function calcShipping(subtotal: number): number {
  return subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
}

export function calcGrandTotal(items: CartItemData[]): number {
  const subtotal = calcSubtotal(items);
  return subtotal + calcShipping(subtotal);
}
