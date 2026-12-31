'use client';

import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { hideToast } from '../store/uiSlice';

export const Toast: React.FC = () => {
  const dispatch = useAppDispatch();
  const toast = useAppSelector((state) => state.ui.toast);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => dispatch(hideToast()), 3200);
    return () => window.clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[60] max-w-sm">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#33040C] text-[#FDEED8] border border-[#FDEED8]/20 shadow-xl">
        <Check className="w-4 h-4 shrink-0 text-[#FDEED8]" strokeWidth={1.8} />
        <p className="text-[13px] font-normal">{toast.message}</p>
        <button
          type="button"
          onClick={() => dispatch(hideToast())}
          aria-label="Dismiss notification"
          className="ml-2 text-[#FDEED8]/60 hover:text-[#FDEED8] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
