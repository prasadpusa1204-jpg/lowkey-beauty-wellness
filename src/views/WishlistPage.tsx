'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import { selectWishlistIds } from '../store/wishlistSlice';
import { PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const wishlistIds = useAppSelector(selectWishlistIds);
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-[70vh] bg-[#FDEED8] text-[#480612] py-[100px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <h1 className="text-[36px] sm:text-[44px] font-normal tracking-[-0.02em] pb-6 border-b border-[#480612]/20">
          Saved Essentials
        </h1>

        {savedProducts.length === 0 ? (
          <div className="py-20 text-center">
            <Heart className="w-10 h-10 text-[#480612]/25 mx-auto mb-4" strokeWidth={1.2} />
            <p className="text-[20px] font-normal mb-2">Your wishlist is empty</p>
            <p className="text-[14px] text-[#480612]/80 mb-7">
              Tap the heart icon on any essential to keep it saved for later.
            </p>
            <Link
              href="/collections"
              className="inline-block px-7 py-3 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium"
            >
              Discover Collection
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedProducts.map((p) => (
              <ProductCard key={p.id} product={p} variant="light" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
