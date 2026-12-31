'use client';

import React from 'react';
import Link from 'next/link';
import { Package } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import { selectOrders } from '../store/ordersSlice';
import { formatINR } from '../data/catalog';

export const OrdersPage: React.FC = () => {
  const orders = useAppSelector(selectOrders);

  return (
    <div className="min-h-[70vh] bg-[#FDEED8] text-[#480612] py-[100px]">
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        <h1 className="text-[36px] sm:text-[44px] font-normal tracking-[-0.02em] pb-6 border-b border-[#480612]/20">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="py-20 text-center">
            <Package className="w-10 h-10 text-[#480612]/25 mx-auto mb-4" strokeWidth={1.2} />
            <p className="text-[20px] font-normal mb-2">No orders yet</p>
            <p className="text-[14px] text-[#480612]/80 mb-7">
              When you place an order, its receipt and tracking summary will appear here.
            </p>
            <Link
              href="/collections"
              className="inline-block px-7 py-3 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium"
            >
              Explore Essentials
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {orders.map((order) => (
              <article
                key={order.id}
                className="bg-[#FEF4E6] border border-[#480612]/20 p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#480612]/20">
                  <div>
                    <p className="text-[16px] font-semibold tabular-nums">Order #{order.id}</p>
                    <p className="text-[12.5px] text-[#480612]/80">
                      Placed {order.placedAt} · {order.paymentMethod.toUpperCase()} ·{' '}
                      {order.status}
                    </p>
                  </div>
                  <p className="text-[18px] font-semibold tabular-nums">
                    {formatINR(order.total)}
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-[14px]">
                  {order.items.map((item) => (
                    <li
                      key={`${order.id}-${item.productId}-${item.variantId}`}
                      className="flex justify-between gap-4 text-[#480612]/80"
                    >
                      <span className="text-[#480612]">
                        {item.name} ({item.variantLabel}) × {item.quantity}
                      </span>
                      <span className="tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 pt-3 border-t border-[#480612]/20 text-[12.5px] text-[#480612]/80">
                  Shipping to: {order.address.fullName}, {order.address.addressLine},{' '}
                  {order.address.city}, {order.address.state} — {order.address.pincode}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
