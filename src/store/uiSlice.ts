import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ToastMessage {
  id: number;
  message: string;
  tone?: 'default' | 'success';
}

export interface UiState {
  cartDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  toast: ToastMessage | null;
}

const initialState: UiState = {
  cartDrawerOpen: false,
  mobileMenuOpen: false,
  toast: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openCartDrawer(state) {
      state.cartDrawerOpen = true;
      state.mobileMenuOpen = false;
    },
    closeCartDrawer(state) {
      state.cartDrawerOpen = false;
    },
    toggleCartDrawer(state) {
      state.cartDrawerOpen = !state.cartDrawerOpen;
    },
    openMobileMenu(state) {
      state.mobileMenuOpen = true;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    },
    showToast(state, action: PayloadAction<{ message: string; tone?: 'default' | 'success' }>) {
      state.toast = {
        id: Date.now(),
        message: action.payload.message,
        tone: action.payload.tone ?? 'default',
      };
    },
    hideToast(state) {
      state.toast = null;
    },
  },
});

export const {
  openCartDrawer,
  closeCartDrawer,
  toggleCartDrawer,
  openMobileMenu,
  closeMobileMenu,
  showToast,
  hideToast,
} = uiSlice.actions;

export default uiSlice.reducer;
