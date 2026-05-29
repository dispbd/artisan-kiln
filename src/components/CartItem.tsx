'use client';

import { motion } from 'framer-motion';
import { useAppDispatch } from '@/hooks/redux';
import {
  type CartItem as CartItemType,
  incrementQuantity,
  decrementQuantity,
  removeItem,
} from '@/store/cartSlice';
import TileIcon from './TileIcon';

interface Props {
  item: CartItemType;
}

export default function CartItem({ item }: Props) {
  const dispatch = useAppDispatch();
  const lineTotal = (item.price * item.quantity).toFixed(2);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, transition: { duration: 0.22 } }}
      className="flex items-center gap-3 py-4 border-b border-divider"
    >
      <TileIcon
        tileId={item.id}
        size={52}
        className="rounded shrink-0"
      />

      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-white truncate">{item.name}</p>
        <p className="text-muted text-xs mt-0.5">${item.price.toFixed(2)} / tile</p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => dispatch(decrementQuantity(item.id))}
          className="w-7 h-7 rounded bg-dark-600 text-white hover:bg-dark-500 transition-colors flex items-center justify-center text-base leading-none select-none"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <motion.span
          key={item.quantity}
          initial={{ scale: 1.35 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="w-8 text-center text-sm font-semibold text-white"
        >
          {item.quantity}
        </motion.span>
        <button
          onClick={() => dispatch(incrementQuantity(item.id))}
          className="w-7 h-7 rounded bg-dark-600 text-white hover:bg-dark-500 transition-colors flex items-center justify-center text-base leading-none select-none"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <div className="min-w-[58px] text-right">
        <span className="font-bold text-gold-500 text-sm">${lineTotal}</span>
      </div>

      <button
        onClick={() => dispatch(removeItem(item.id))}
        className="w-7 h-7 rounded text-muted hover:text-red-400 hover:bg-red-400/10 transition-colors flex items-center justify-center text-lg leading-none"
        aria-label={`Remove ${item.name}`}
      >
        ×
      </button>
    </motion.div>
  );
}
