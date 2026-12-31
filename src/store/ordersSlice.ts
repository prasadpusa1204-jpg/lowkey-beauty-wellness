import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from './cartSlice';

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  status: 'Confirmed' | 'Preparing Shipment' | 'In Transit' | 'Delivered';
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: PaymentMethod;
  deliverySpeed: 'standard' | 'express';
  address: ShippingAddress;
  couponCode: string | null;
}

export interface OrdersState {
  orders: OrderRecord[];
  latestOrderId: string | null;
}

const STORAGE_KEY = 'lowkey_orders_v1';

function loadInitial(): OrdersState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<OrdersState>;
      return {
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        latestOrderId: parsed.latestOrderId ?? null,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { orders: [], latestOrderId: null };
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState: loadInitial(),
  reducers: {
    placeOrder(state, action: PayloadAction<OrderRecord>) {
      state.orders.unshift(action.payload);
      state.latestOrderId = action.payload.id;
    },
  },
});

export const { placeOrder } = ordersSlice.actions;
export const selectOrders = (state: { orders: OrdersState }) => state.orders.orders;
export const selectLatestOrderId = (state: { orders: OrdersState }) => state.orders.latestOrderId;
export default ordersSlice.reducer;
