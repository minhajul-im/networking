import { CartItem, CartStateType } from "@/types/cart.type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: CartStateType = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCartFn: (state: CartStateType, action: PayloadAction<CartItem>) => {
      state.items.push(action.payload);
    },

    removeFromCartFn: (state: CartStateType, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item: CartItem) => item.id !== action.payload
      );
    },

    incrementFn: (
      state: CartStateType,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      }
    },

    decrementFn: (
      state: CartStateType,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, item.quantity - 1);
      }
    },

    setCartFn: (state: CartStateType, action: PayloadAction<CartItem[]>) => {
      state.items = [...action.payload];
    },

    clearCartFn: (state: CartStateType) => {
      state.items = [];
    },
  },
});

export const {
  addToCartFn,
  incrementFn,
  decrementFn,
  removeFromCartFn,
  clearCartFn,
  setCartFn,
} = cartSlice.actions;

export default cartSlice.reducer;
