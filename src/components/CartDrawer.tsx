'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  FREE_SHIPPING_THRESHOLD,
  removeItem,
  selectCartItems,
  selectCartShipping,
  selectCartSubtotal,
  updateQuantity,
} from '../store/cartSlice';
import { closeCartDrawer } from '../store/uiSlice';
import { formatINR } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export const CartDrawer: React.FC = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.cartDrawerOpen);
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const shipping = useAppSelector(selectCartShipping);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) dispatch(closeCartDrawer());
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, dispatch]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="fixed inset-0 bg-[#1B0308]/60 backdrop-blur-[2px] transition-opacity"
        onClick={() => dispatch(closeCartDrawer())}
      />
      <aside className="relative z-10 w-full max-w-[440px] bg-[#FDEED8] text-[#480612] h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#480612]/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#480612]" strokeWidth={1.6} />
            <h2 className="text-[16px] font-medium tracking-[0.01em]">
              Your Bag{' '}
              <span className="text-[#480612]/80 font-normal tabular-nums">
                ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dispatch(closeCartDrawer())}
            aria-label="Close shopping bag"
            className="p-2 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#480612]/70 hover:text-[#480612] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#FEF4E6] border-b border-[#480612]/20">
            <p className="text-[12.5px] text-[#480612]/90 mb-2">
              {remaining === 0
                ? 'Complimentary shipping unlocked for your order.'
                : `Add ${formatINR(remaining)} more for complimentary shipping.`}
            </p>
            <div className="w-full h-1 bg-[#480612]/15 overflow-hidden">
              <div
                className="h-full bg-[#480612] transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#480612]/25 mb-4" strokeWidth={1.2} />
              <p className="text-[18px] font-medium text-[#480612] mb-2">Your bag is empty</p>
              <p className="text-[13.5px] text-[#480612]/80 max-w-[260px] mb-6 leading-relaxed">
                Explore thoughtfully curated skincare, healthcare, and wellness essentials.
              </p>
              <Link
                href="/collections"
                onClick={() => dispatch(closeCartDrawer())}
                className="px-7 py-3 bg-[#480612] text-[#FDEED8] text-[13px] font-medium tracking-[0.02em] hover:bg-[#5E0B1A] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#480612]/20">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="py-5 first:pt-0 flex gap-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => dispatch(closeCartDrawer())}
                    className="w-20 h-20 shrink-0 bg-white overflow-hidden border border-[#480612]/20"
                  >
                    <ResilientImage src={item.image} alt={item.name} />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.08em] text-[#480612]/80">
                          {item.brand}
                        </p>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => dispatch(closeCartDrawer())}
                          className="text-[14px] font-medium text-[#480612] hover:underline line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <p className="text-[12px] text-[#480612]/80 mt-0.5">{item.variantLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(removeItem({ productId: item.productId, variantId: item.variantId }))
                        }
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#480612]/80 hover:text-[#480612] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#480612]/30">
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                productId: item.productId,
                                variantId: item.variantId,
                                quantity: item.quantity - 1,
                              })
                            )
                          }
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#F3DEC2] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-[12.5px] font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                productId: item.productId,
                                variantId: item.variantId,
                                quantity: item.quantity + 1,
                              })
                            )
                          }
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#F3DEC2] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <span className="text-[13.5px] font-semibold tabular-nums text-[#480612]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                        {item.mrp > item.price && (
                          <span className="ml-1.5 text-[11.5px] line-through text-[#480612]/80 tabular-nums">
                            {formatINR(item.mrp * item.quantity)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="px-6 py-5 bg-[#FEF4E6] border-t border-[#480612]/20 space-y-4">
            <div className="space-y-1.5 text-[13.5px]">
              <div className="flex justify-between text-[#480612]/80">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#480612] font-medium">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#480612]/80">
                <span>Shipping</span>
                <span className="tabular-nums text-[#480612]">
                  {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                href="/checkout"
                onClick={() => dispatch(closeCartDrawer())}
                className="w-full py-3.5 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium tracking-[0.02em] flex items-center justify-center gap-2 hover:bg-[#5E0B1A] transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>
              <Link
                href="/cart"
                onClick={() => dispatch(closeCartDrawer())}
                className="w-full py-2.5 border border-[#480612] text-[#480612] text-[13px] font-medium text-center hover:bg-[#480612]/5 transition-colors"
              >
                View Full Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
