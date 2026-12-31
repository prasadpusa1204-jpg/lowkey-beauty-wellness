'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, CreditCard, Smartphone, Truck, ArrowRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearCart,
  selectCartDiscount,
  selectCartItems,
  selectCartShipping,
  selectCartSubtotal,
  selectCartTotal,
} from '../store/cartSlice';
import { PaymentMethod, placeOrder, OrderRecord } from '../store/ordersSlice';
import { formatINR } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const CheckoutPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const discount = useAppSelector(selectCartDiscount);
  const baseShipping = useAppSelector(selectCartShipping);
  const baseTotal = useAppSelector(selectCartTotal);
  const couponCode = useAppSelector((s) => s.cart.couponCode);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('Telangana');
  const [pincode, setPincode] = useState('');
  const [deliverySpeed, setDeliverySpeed] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiId, setUpiId] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const expressFee = deliverySpeed === 'express' ? 120 : 0;
  const totalShipping = baseShipping + expressFee;
  const finalTotal = baseTotal + expressFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !addressLine.trim() || !city.trim() || !pincode.trim()) {
      setError('Please complete all required shipping address fields.');
      return;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }
    setError('');

    const order: OrderRecord = {
      id: `LK-${Math.floor(100000 + Math.random() * 899999)}`,
      placedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Confirmed',
      items: [...items],
      subtotal,
      discount,
      shipping: totalShipping,
      total: finalTotal,
      paymentMethod,
      deliverySpeed,
      couponCode,
      address: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        addressLine: addressLine.trim(),
        city: city.trim(),
        state: stateName.trim(),
        pincode: pincode.trim(),
      },
    };

    dispatch(placeOrder(order));
    dispatch(clearCart());
    setConfirmedOrder(order);
    window.scrollTo(0, 0);
  };

  if (confirmedOrder) {
    return (
      <div className="min-h-[75vh] bg-[#FDEED8] text-[#480612] py-16 sm:py-24 px-6">
        <div className="max-w-[680px] mx-auto bg-[#FEF4E6] border border-[#480612]/20 p-8 sm:p-12 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#266B53] mx-auto mb-5" strokeWidth={1.4} />
          <p className="text-[12px] uppercase tracking-[0.14em] text-[#480612]/80 mb-2">
            Order Confirmed
          </p>
          <h1 className="text-[32px] sm:text-[40px] font-normal tracking-[-0.02em]">
            Thank You, {confirmedOrder.address.fullName.split(' ')[0]}.
          </h1>
          <p className="mt-3 text-[14.5px] text-[#480612]/80 leading-relaxed">
            Order <span className="font-semibold text-[#480612] tabular-nums">#{confirmedOrder.id}</span>{' '}
            is confirmed and preparing for dispatch to {confirmedOrder.address.city}.
          </p>

          <div className="mt-8 pt-6 border-t border-b border-[#480612]/20 py-6 text-left space-y-3 text-[13.5px]">
            {confirmedOrder.items.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="flex justify-between gap-4">
                <span className="text-[#480612]">
                  {item.name} × {item.quantity}
                </span>
                <span className="tabular-nums font-medium">
                  {formatINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="pt-3 border-t border-[#480612]/20 flex justify-between font-semibold text-[15px]">
              <span>Total Paid ({confirmedOrder.paymentMethod.toUpperCase()})</span>
              <span className="tabular-nums">{formatINR(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/orders"
              className="px-7 py-3 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium hover:bg-[#5E0B1A] transition-colors"
            >
              View Order History
            </Link>
            <Link
              href="/collections"
              className="px-7 py-3 border border-[#480612] text-[#480612] text-[13.5px] font-medium hover:bg-[#480612]/5 transition-colors"
            >
              Continue Exploring
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#FDEED8] text-[#480612] flex flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-[32px] font-normal mb-3">Nothing to check out yet</h1>
        <p className="text-[14.5px] text-[#480612]/80 mb-7">
          Add an essential to your bag to proceed to checkout.
        </p>
        <Link
          href="/collections"
          className="px-7 py-3 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium"
        >
          Browse Essentials
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FDEED8] text-[#480612] min-h-screen py-[100px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <h1 className="text-[36px] sm:text-[46px] font-normal tracking-[-0.02em] pb-8 border-b border-[#480612]/20">
          Checkout
        </h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-10">
          {/* Left Form Columns */}
          <div className="lg:col-span-7 space-y-12">
            {/* Shipping Address */}
            <section>
              <h2 className="text-[20px] font-normal mb-6">1. Shipping Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[12px] text-[#480612]/80 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Rao"
                    className="w-full px-4 py-3 bg-[#FEF4E6] border border-[#480612]/20 text-[14px] focus:outline-none focus:border-[#480612]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#480612]/80 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full px-4 py-3 bg-[#FEF4E6] border border-[#480612]/20 text-[14px] focus:outline-none focus:border-[#480612]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#480612]/80 mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-[#FEF4E6] border border-[#480612]/20 text-[14px] focus:outline-none focus:border-[#480612]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[12px] text-[#480612]/80 mb-1.5">
                    Street Address / Apartment *
                  </label>
                  <input
                    type="text"
                    required
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    placeholder="Flat 4B, Jubilee Hills Road No. 36"
                    className="w-full px-4 py-3 bg-[#FEF4E6] border border-[#480612]/20 text-[14px] focus:outline-none focus:border-[#480612]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#480612]/80 mb-1.5">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Hyderabad"
                    className="w-full px-4 py-3 bg-[#FEF4E6] border border-[#480612]/20 text-[14px] focus:outline-none focus:border-[#480612]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#480612]/80 mb-1.5">State *</label>
                  <input
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FEF4E6] border border-[#480612]/20 text-[14px] focus:outline-none focus:border-[#480612]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#480612]/80 mb-1.5">PIN Code *</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="500062"
                    className="w-full px-4 py-3 bg-[#FEF4E6] border border-[#480612]/20 text-[14px] tabular-nums focus:outline-none focus:border-[#480612]"
                  />
                </div>
              </div>
            </section>

            {/* Delivery Speed */}
            <section>
              <h2 className="text-[20px] font-normal mb-5">2. Delivery Speed</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    id: 'standard' as const,
                    label: 'Standard Delivery',
                    eta: '3–5 business days',
                    fee: baseShipping === 0 ? 'Complimentary' : formatINR(baseShipping),
                  },
                  {
                    id: 'express' as const,
                    label: 'Priority Express',
                    eta: '1–2 business days',
                    fee: `+${formatINR(120)}`,
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDeliverySpeed(opt.id)}
                    className={`p-5 text-left border transition-colors cursor-pointer ${
                      deliverySpeed === opt.id
                        ? 'border-[#480612] bg-[#FEF4E6]'
                        : 'border-[#480612]/20 hover:border-[#480612]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[14.5px] font-medium">{opt.label}</span>
                      <span className="text-[13px] tabular-nums">{opt.fee}</span>
                    </div>
                    <p className="text-[12.5px] text-[#480612]/80">{opt.eta}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Payment Method */}
            <section>
              <h2 className="text-[20px] font-normal mb-5">3. Payment Method</h2>
              <div className="space-y-3">
                {[
                  { id: 'upi' as PaymentMethod, icon: Smartphone, label: 'UPI (GPay / PhonePe / Paytm)' },
                  { id: 'card' as PaymentMethod, icon: CreditCard, label: 'Credit or Debit Card' },
                  { id: 'cod' as PaymentMethod, icon: Truck, label: 'Cash on Delivery (COD)' },
                ].map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <div
                      key={opt.id}
                      className={`border transition-colors ${
                        paymentMethod === opt.id ? 'border-[#480612] bg-[#FEF4E6]' : 'border-[#480612]/20'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className="w-full px-5 py-4 flex items-center gap-3.5 text-left cursor-pointer"
                      >
                        <Icon className="w-4 h-4 text-[#480612]" strokeWidth={1.6} />
                        <span className="text-[14px] font-medium">{opt.label}</span>
                      </button>
                      {paymentMethod === 'upi' && opt.id === 'upi' && (
                        <div className="px-5 pb-4">
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="yourname@upi (optional for demo confirmation)"
                            className="w-full px-3.5 py-2.5 bg-white border border-[#480612]/20 text-[13px] focus:outline-none focus:border-[#480612]"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {error && <p className="text-[13px] text-[#B3261E] font-medium">{error}</p>}
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-5">
            <div className="bg-[#FEF4E6] border border-[#480612]/20 p-7 sm:p-8 lg:sticky lg:top-[96px]">
              <h2 className="text-[20px] font-normal mb-6">Your Order</h2>
              <ul className="divide-y divide-[#480612]/20 max-h-[320px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <li key={`${item.productId}-${item.variantId}`} className="py-4 first:pt-0 flex gap-3.5">
                    <div className="w-16 h-16 shrink-0 bg-white overflow-hidden border border-[#480612]/20">
                      <ResilientImage src={item.image} alt={item.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13.5px] font-medium line-clamp-1">{item.name}</p>
                      <p className="text-[12px] text-[#480612]/80">
                        {item.variantLabel} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="text-[13.5px] font-medium tabular-nums">
                      {formatINR(item.price * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#480612]/20 space-y-2.5 text-[14px] tabular-nums">
                <div className="flex justify-between text-[#480612]/80">
                  <span>Subtotal</span>
                  <span className="text-[#480612]">{formatINR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#266B53]">
                    <span>Discount ({couponCode})</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#480612]/80">
                  <span>Shipping</span>
                  <span className="text-[#480612]">
                    {totalShipping === 0 ? 'Complimentary' : formatINR(totalShipping)}
                  </span>
                </div>
                <div className="pt-3 mt-3 border-t border-[#480612]/20 flex justify-between items-baseline">
                  <span className="text-[15px] font-medium">Total Payable</span>
                  <span className="text-[22px] font-semibold">{formatINR(finalTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-7 w-full py-3.5 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium tracking-[0.02em] flex items-center justify-center gap-2 hover:bg-[#5E0B1A] transition-colors cursor-pointer"
              >
                <span>Place Order — {formatINR(finalTotal)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};
