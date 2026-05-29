import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { TileId } from '@/lib/tiles';

export interface CartItem {
  id: TileId;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [
    { id: 'ocean-wave',     name: 'Ocean Wave',     price: 12.50, quantity: 3 },
    { id: 'forest-fern',    name: 'Forest Fern',    price:  8.00, quantity: 2 },
    { id: 'terracotta-dot', name: 'Terracotta Dot', price: 15.00, quantity: 2 },
    { id: 'yellow-star',    name: 'Yellow Star',    price: 10.00, quantity: 1 },
  ],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    incrementQuantity(state, action: PayloadAction<TileId>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQuantity(state, action: PayloadAction<TileId>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    removeItem(state, action: PayloadAction<TileId>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const { incrementQuantity, decrementQuantity, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
