import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface WishlistState {
  productIds: string[];
}

const STORAGE_KEY = 'lowkey_wishlist_v1';

function loadInitial(): WishlistState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed)) return { productIds: parsed };
    }
  } catch {
    // Ignore storage read errors
  }
  return { productIds: [] };
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: loadInitial(),
  reducers: {
    toggleWishlist(state, action: PayloadAction<string>) {
      const idx = state.productIds.indexOf(action.payload);
      if (idx >= 0) {
        state.productIds.splice(idx, 1);
      } else {
        state.productIds.push(action.payload);
      }
    },
    removeFromWishlist(state, action: PayloadAction<string>) {
      state.productIds = state.productIds.filter((id) => id !== action.payload);
    },
  },
});

export const { toggleWishlist, removeFromWishlist } = wishlistSlice.actions;
export const selectWishlistIds = (state: { wishlist: WishlistState }) => state.wishlist.productIds;
export default wishlistSlice.reducer;
