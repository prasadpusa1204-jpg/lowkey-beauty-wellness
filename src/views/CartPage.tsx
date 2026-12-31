'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  applyCoupon,
  FREE_SHIPPING_THRESHOLD,
  isValidCoupon,
  removeCoupon,
  removeItem,
  selectCartDiscount,
  selectCartItems,
  selectCartMrpTotal,
  selectCartShipping,
  selectCartSubtotal,
  selectCartTotal,
  updateQuantity,
} from '../store/cartSlice';
import { formatINR } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const CartPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const mrpTotal = useAppSelector(selectCartMrpTotal);
  const discount = useAppSelector(selectCartDiscount);
  const shipping = useAppSelector(selectCartShipping);
  const total = useAppSelector(selectCartTotal);
  const couponCode = useAppSelector((s) => s.cart.couponCode);

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    if (isValidCoupon(couponInput)) {
      dispatch(applyCoupon(couponInput));
      setCouponInput('');
      setCouponError('');
    } else {
      setCouponError('Invalid code. Try LOWKEY10 or RITUAL15.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#FDEED8] text-[#480612] flex flex-col items-center justify-center px-6 py-24 text-center">
        <ShoppingBag className="w-11 h-11 text-[#480612]/25 mb-5" strokeWidth={1.2} />
        <h1 className="text-[32px] font-normal mb-3">Your shopping bag is empty</h1>
        <p className="text-[14.5px] text-[#480612]/80 max-w-md mb-8">
          Begin with our most loved skincare, healthcare, and wellness essentials.
        </p>
        <Link
          href="/collections"
          className="px-8 py-3.5 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium hover:bg-[#5E0B1A] transition-colors"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const totalSavings = Math.max(0, mrpTotal - subtotal) + discount;

  return (
    <div className="bg-[#FDEED8] text-[#480612] min-h-screen py-[100px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="pb-8 border-b border-[#480612]/20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-[36px] sm:text-[46px] font-normal tracking-[-0.02em]">
              Shopping Bag
            </h1>
            <p className="mt-2 text-[14px] text-[#480612]/80">
              {remaining === 0
                ? 'Complimentary shipping unlocked on your order.'
                : `Add ${formatINR(remaining)} more to unlock complimentary shipping.`}
            </p>
          </div>
          <Link
            href="/collections"
            className="text-[13px] text-[#480612] underline underline-offset-4"
          >
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-10">
          {/* Bag Items */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#480612]/20">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="py-6 first:pt-0 flex flex-col sm:flex-row gap-5 sm:gap-6"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="w-28 h-28 shrink-0 bg-white overflow-hidden border border-[#480612]/20"
                  >
                    <ResilientImage src={item.image} alt={item.name} />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-[#480612]/80">
                          {item.brand}
                        </p>
                        <Link
                          href={`/products/${item.slug}`}
                          className="text-[18px] font-medium text-[#480612] hover:underline underline-offset-4"
                        >
                          {item.name}
                        </Link>
                        <p className="text-[13px] text-[#480612]/80 mt-0.5">{item.variantLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            removeItem({ productId: item.productId, variantId: item.variantId })
                          )
                        }
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#480612]/80 hover:text-[#480612] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center border border-[#480612]/30 bg-[#FEF4E6]">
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
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#F3DEC2] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-[13.5px] font-medium tabular-nums">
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
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#F3DEC2] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-[16px] font-semibold text-[#480612]">
                          {formatINR(item.price * item.quantity)}
                        </p>
                        {item.mrp > item.price && (
                          <p className="text-[12px] line-through text-[#480612]/80">
                            {formatINR(item.mrp * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Summary Panel */}
          <aside className="lg:col-span-4">
            <div className="bg-[#FEF4E6] border border-[#480612]/20 p-7 sm:p-8 lg:sticky lg:top-[96px]">
              <h2 className="text-[20px] font-normal mb-6">Order Summary</h2>

              {/* Coupon Form */}
              <div className="pb-6 mb-6 border-b border-[#480612]/20">
                {couponCode ? (
                  <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#480612] text-[#FDEED8] text-[13px]">
                    <span className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{couponCode} applied</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => dispatch(removeCoupon())}
                      aria-label="Remove coupon"
                      className="hover:opacity-75 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value);
                          setCouponError('');
                        }}
                        placeholder="Promo code (e.g. LOWKEY10)"
                        className="flex-1 min-w-0 px-3 py-2.5 bg-white border border-[#480612]/20 text-[13px] focus:outline-none focus:border-[#480612]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 border border-[#480612] text-[13px] font-medium hover:bg-[#480612] hover:text-[#FDEED8] transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && <p className="text-[12px] text-[#B3261E]">{couponError}</p>}
                  </form>
                )}
              </div>

              <div className="space-y-3 text-[14px] tabular-nums">
                <div className="flex justify-between text-[#480612]/80">
                  <span>Bag Subtotal</span>
                  <span className="text-[#480612]">{formatINR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#266B53]">
                    <span>Promo Discount</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#480612]/80">
                  <span>Shipping</span>
                  <span className="text-[#480612]">
                    {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                  </span>
                </div>
                <div className="pt-4 mt-4 border-t border-[#480612]/20 flex justify-between items-baseline">
                  <span className="text-[15px] font-medium">Total</span>
                  <span className="text-[22px] font-semibold text-[#480612]">
                    {formatINR(total)}
                  </span>
                </div>
                {totalSavings > 0 && (
                  <p className="text-[12.5px] text-[#266B53] text-right">
                    Total savings of {formatINR(totalSavings)}
                  </p>
                )}
              </div>

              <Link
                href="/checkout"
                className="mt-7 w-full py-3.5 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium tracking-[0.02em] flex items-center justify-center gap-2 hover:bg-[#5E0B1A] transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
