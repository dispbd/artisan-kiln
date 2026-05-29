'use client';

import { AnimatePresence } from 'framer-motion';
import { useAppSelector } from '@/hooks/redux';
import CartItem from './CartItem';
import OrderSummary from './OrderSummary';
import CheckoutForm from './CheckoutForm';

export default function OrderPanel() {
  const items = useAppSelector((s) => s.cart.items);

  return (
    <div className="bg-surface rounded-2xl p-6">
      <h2 className="text-xl font-bold text-white tracking-tight mb-1">Your Order</h2>
      <p className="text-xs text-muted mb-3 uppercase tracking-widest">
        {items.length} {items.length === 1 ? 'item' : 'items'}
      </p>

      {items.length === 0 ? (
        <p className="text-muted text-sm py-10 text-center">Your cart is empty.</p>
      ) : (
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </AnimatePresence>
      )}

      <div className="border-t border-divider">
        <OrderSummary />
      </div>

      <CheckoutForm />
    </div>
  );
}
