'use client';

import { useAppSelector } from '@/hooks/redux';
import { calcSubtotal, calcShipping } from '@/lib/calculations';

export default function OrderSummary() {
  const items = useAppSelector((s) => s.cart.items);
  const subtotal = calcSubtotal(items);
  const shipping = calcShipping(subtotal);
  const grandTotal = subtotal + shipping;

  return (
    <div className="space-y-3 py-5">
      <div className="flex justify-between text-sm">
        <span className="text-muted">Subtotal</span>
        <span className="text-white font-medium">${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-muted">Shipping</span>
        <span className={shipping === 0 ? 'text-emerald-400 font-medium' : 'text-white font-medium'}>
          {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
        </span>
      </div>
      <div className="flex justify-between pt-3 border-t border-divider">
        <span className="font-bold text-white text-base">Grand Total</span>
        <span className="font-bold text-gold-400 text-lg">${grandTotal.toFixed(2)}</span>
      </div>
    </div>
  );
}
