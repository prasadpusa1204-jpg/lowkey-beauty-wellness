'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product } from '../data/catalog';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addItem } from '../store/cartSlice';
import { toggleWishlist, selectWishlistIds } from '../store/wishlistSlice';
import { openCartDrawer, showToast } from '../store/uiSlice';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  variant?: 'dark' | 'light';
  /** Minimal homepage styling matching exact Figma card proportions */
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'dark',
  compact = false,
}) => {
  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector(selectWishlistIds);
  const isWishlisted = wishlistIds.includes(product.id);
  const defaultVariant = product.variants[0];

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addItem({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        variantId: defaultVariant.id,
        variantLabel: defaultVariant.label,
        price: product.price,
        mrp: product.mrp,
        image: product.image,
      })
    );
    dispatch(openCartDrawer());
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
    dispatch(
      showToast({
        message: isWishlisted
          ? `Removed ${product.name} from saved`
          : `Saved ${product.name}`,
      })
    );
  };

  const isDark = variant === 'dark';

  return (
    <article className="group flex flex-col h-full">
      <Link
        href={`/products/${product.slug}`}
        className={`relative block overflow-hidden bg-white ${
          compact ? 'aspect-[337/363]' : 'aspect-square'
        }`}
      >
        <ResilientImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Render clean HTML badge ONLY when photo does not already have one baked in */}
        {!product.hasEmbeddedBadge && product.badge && (
          <span
            className={`absolute top-3 right-3 px-2.5 py-1 text-[11px] font-medium tracking-[0.02em] text-white ${
              product.badge === 'Limited Time Deal'
                ? 'bg-[#D13232]'
                : product.badge === 'Best Seller'
                  ? 'bg-[#266B53]'
                  : 'bg-[#480612]'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist hover/focus toggle */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          className={`absolute top-3 left-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 text-[#480612] transition-opacity duration-200 cursor-pointer ${
            isWishlisted ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
          }`}
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.6}
            fill={isWishlisted ? '#480612' : 'none'}
          />
        </button>
      </Link>

      <div className="flex flex-col flex-1 pt-5">
        <Link href={`/products/${product.slug}`} className="block">
          {!compact && (
            <p
              className={`text-[11px] uppercase tracking-[0.09em] mb-1 ${
                isDark ? 'text-[#FDEED8]/80' : 'text-[#480612]/80'
              }`}
            >
              {product.brand}
            </p>
          )}
          <h3
            className={`text-[18px] sm:text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] line-clamp-1 group-hover:underline underline-offset-4 ${
              isDark ? 'text-[#FDEED8]' : 'text-[#480612]'
            }`}
          >
            {product.name}
          </h3>
        </Link>

        <p
          className={`mt-2 text-[12.5px] leading-[1.55] line-clamp-2 ${
            isDark ? 'text-[#FDEED8]/80' : 'text-[#480612]/80'
          }`}
        >
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-1.5 tabular-nums whitespace-nowrap">
            <span
              className={`text-[11px] ${
                isDark ? 'text-[#FDEED8]/80' : 'text-[#480612]/80'
              }`}
            >
              M.R.P
            </span>
            <span
              className={`text-[11px] line-through ${
                isDark ? 'text-[#FDEED8]/80' : 'text-[#480612]/80'
              }`}
            >
              ₹{product.mrp}
            </span>
            <span
              className={`text-[15px] font-semibold ${
                isDark ? 'text-[#FDEED8]' : 'text-[#480612]'
              }`}
            >
              {product.price}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            className={`px-5 py-2 text-[12.5px] font-medium whitespace-nowrap shrink-0 border transition-colors duration-200 cursor-pointer ${
              isDark
                ? 'border-[#FDEED8]/55 text-[#FDEED8] hover:bg-[#FDEED8] hover:text-[#480612]'
                : 'border-[#480612]/70 text-[#480612] hover:bg-[#480612] hover:text-[#FDEED8]'
            }`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
};
