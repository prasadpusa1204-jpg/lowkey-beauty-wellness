import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  variantId: string;
  variantLabel: string;
  price: number;
  mrp: number;
  image: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  couponCode: string | null;
  discountPercent: number;
}

const VALID_COUPONS: Record<string, number> = {
  LOWKEY10: 10,
  RITUAL15: 15,
  WELCOME20: 20,
};

const STORAGE_KEY = 'lowkey_cart_v1';

function loadInitialState(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CartState>;
      return {
        items: Array.isArray(parsed.items) ? parsed.items : [],
        couponCode: parsed.couponCode ?? null,
        discountPercent: typeof parsed.discountPercent === 'number' ? parsed.discountPercent : 0,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { items: [], couponCode: null, discountPercent: 0 };
}

const initialState: CartState = loadInitialState();

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Omit<CartItem, 'quantity'> & { quantity?: number }>) {
      const { quantity = 1, ...item } = action.payload;
      const existing = state.items.find(
        (i) => i.productId === item.productId && i.variantId === item.variantId
      );
      if (existing) {
        existing.quantity = Math.min(20, existing.quantity + quantity);
      } else {
        state.items.push({ ...item, quantity: Math.max(1, quantity) });
      }
    },
    updateQuantity(
      state,
      action: PayloadAction<{ productId: string; variantId: string; quantity: number }>
    ) {
      const { productId, variantId, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter(
          (i) => !(i.productId === productId && i.variantId === variantId)
        );
        return;
      }
      const existing = state.items.find(
        (i) => i.productId === productId && i.variantId === variantId
      );
      if (existing) {
        existing.quantity = Math.min(20, quantity);
      }
    },
    removeItem(state, action: PayloadAction<{ productId: string; variantId: string }>) {
      state.items = state.items.filter(
        (i) => !(i.productId === action.payload.productId && i.variantId === action.payload.variantId)
      );
    },
    clearCart(state) {
      state.items = [];
      state.couponCode = null;
      state.discountPercent = 0;
    },
    applyCoupon(state, action: PayloadAction<string>) {
      const code = action.payload.trim().toUpperCase();
      if (VALID_COUPONS[code]) {
        state.couponCode = code;
        state.discountPercent = VALID_COUPONS[code];
      }
    },
    removeCoupon(state) {
      state.couponCode = null;
      state.discountPercent = 0;
    },
  },
});

export const { addItem, updateQuantity, removeItem, clearCart, applyCoupon, removeCoupon } =
  cartSlice.actions;

export const isValidCoupon = (code: string): boolean =>
  Boolean(VALID_COUPONS[code.trim().toUpperCase()]);

export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 79;

export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartSubtotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectCartMrpTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
export const selectCartDiscount = (state: { cart: CartState }) => {
  const subtotal = selectCartSubtotal(state);
  return Math.round((subtotal * state.cart.discountPercent) / 100);
};
export const selectCartShipping = (state: { cart: CartState }) => {
  const subtotal = selectCartSubtotal(state);
  if (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return STANDARD_SHIPPING_FEE;
};
export const selectCartTotal = (state: { cart: CartState }) =>
  Math.max(0, selectCartSubtotal(state) - selectCartDiscount(state) + selectCartShipping(state));

export default cartSlice.reducer;
