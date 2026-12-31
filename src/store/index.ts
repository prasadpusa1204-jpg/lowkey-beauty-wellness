import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import wishlistReducer from './wishlistSlice';
import ordersReducer from './ordersSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    orders: ordersReducer,
    ui: uiReducer,
  },
});

store.subscribe(() => {
  const state = store.getState();
  try {
    localStorage.setItem('lowkey_cart_v1', JSON.stringify(state.cart));
    localStorage.setItem('lowkey_wishlist_v1', JSON.stringify(state.wishlist.productIds));
    localStorage.setItem('lowkey_orders_v1', JSON.stringify(state.orders));
  } catch {
    // Ignore storage quota errors
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
