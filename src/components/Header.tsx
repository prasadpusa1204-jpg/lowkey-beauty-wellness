'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingBag, Heart, Package } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCartCount } from '../store/cartSlice';
import { selectWishlistIds } from '../store/wishlistSlice';
import {
  openCartDrawer,
  openMobileMenu,
  closeMobileMenu,
} from '../store/uiSlice';
import { LowkeyWordmark } from './BrandMark';

export const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistIds).length;
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const pathname = usePathname();

  useEffect(() => {
    dispatch(closeMobileMenu());
  }, [pathname, dispatch]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const linkClass = (isActive: boolean) =>
    `relative py-1 text-[13.5px] font-normal tracking-[0.015em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
      isActive
        ? 'text-[#FDEED8] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1px] after:bg-[#FDEED8]'
        : 'text-[#FDEED8]/85 hover:text-[#FDEED8] after:content-[""] after:absolute after:left-0 after:right-full after:-bottom-0.5 after:h-[1px] after:bg-[#FDEED8] hover:after:right-0 after:transition-all after:duration-200'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#480612] text-[#FDEED8] border-b border-[#FDEED8]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 h-[74px] flex items-center justify-between gap-4">
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => dispatch(openMobileMenu())}
            aria-label="Open menu"
            className="lg:hidden -ml-2 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FDEED8] hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FDEED8]"
          >
            <Menu className="w-5 h-5" strokeWidth={1.6} />
          </button>

          {/* Left Desktop Navigation */}
          <nav
            aria-label="Primary left navigation"
            className="hidden lg:flex items-center gap-12 xl:gap-16 flex-1"
          >
            <Link href="/" className={linkClass(pathname === "/")}>
              Home
            </Link>
            <Link href="/collections/skincare" className={linkClass(pathname === "/collections/skincare" || pathname.startsWith("/collections/skincare/"))}>
              Skincare
            </Link>
            <Link href="/collections/healthcare" className={linkClass(pathname === "/collections/healthcare" || pathname.startsWith("/collections/healthcare/"))}>
              Healthcare
            </Link>
          </nav>

          {/* Center Brand Wordmark */}
          <Link
            href="/"
            className="shrink-0 flex items-center justify-center hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FDEED8] px-1"
            aria-label="Lowkey home"
          >
            <LowkeyWordmark className="h-9 sm:h-11 w-auto -mt-1" />
          </Link>

          {/* Right Desktop Navigation */}
          <nav
            aria-label="Primary right navigation"
            className="hidden lg:flex items-center justify-end gap-12 xl:gap-16 flex-1"
          >
            <Link href="/collections/wellness" className={linkClass(pathname === "/collections/wellness" || pathname.startsWith("/collections/wellness/"))}>
              Wellness
            </Link>
            <Link href="/about" className={linkClass(pathname === "/about" || pathname.startsWith("/about/"))}>
              About us
            </Link>
            <button
              type="button"
              onClick={() => dispatch(openCartDrawer())}
              className="py-1 text-[13.5px] font-normal tracking-[0.015em] text-[#FDEED8]/90 hover:text-[#FDEED8] whitespace-nowrap shrink-0 tabular-nums transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FDEED8]"
              aria-label={`Open cart, ${cartCount} items`}
            >
              Cart({cartCount})
            </button>
          </nav>

          {/* Mobile Cart Button */}
          <button
            type="button"
            onClick={() => dispatch(openCartDrawer())}
            aria-label={`Open cart, ${cartCount} items`}
            className="lg:hidden -mr-2 px-2 py-2 min-w-[44px] min-h-[44px] flex items-center justify-end gap-1.5 text-[13px] text-[#FDEED8] whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FDEED8]"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
            <span>({cartCount})</span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity"
            onClick={() => dispatch(closeMobileMenu())}
          />
          <aside className="relative z-10 w-[84%] max-w-[340px] bg-[#480612] text-[#FDEED8] h-full flex flex-col justify-between p-6 shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#FDEED8]/15">
                <Link
                  href="/"
                  onClick={() => dispatch(closeMobileMenu())}
                  className="text-[#FDEED8]"
                >
                  <LowkeyWordmark className="h-7 w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={() => dispatch(closeMobileMenu())}
                  aria-label="Close menu"
                  className="p-2 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FDEED8]/80 hover:text-[#FDEED8]"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} />
                </button>
              </div>

              <nav className="mt-6 flex flex-col divide-y divide-[#FDEED8]/10">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/collections', label: 'All Essentials' },
                  { to: '/collections/skincare', label: 'Skincare' },
                  { to: '/collections/healthcare', label: 'Healthcare' },
                  { to: '/collections/wellness', label: 'Wellness' },
                  { to: '/collections/body-care', label: 'Body Care' },
                  { to: '/journal', label: 'Journal' },
                  { to: '/about', label: 'About us' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    href={item.to}
                    className="py-3.5 text-[16px] font-light tracking-[0.01em] text-[#FDEED8]/90 hover:text-[#FDEED8] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#FDEED8]/15 flex flex-col gap-3">
              <Link
                href="/wishlist"
                className="flex items-center justify-between py-2.5 text-sm text-[#FDEED8]/85 hover:text-[#FDEED8]"
              >
                <span className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4" strokeWidth={1.5} /> Saved Essentials
                </span>
                <span className="tabular-nums text-[#FDEED8]/80">{wishlistCount}</span>
              </Link>
              <Link
                href="/orders"
                className="flex items-center gap-2.5 py-2.5 text-sm text-[#FDEED8]/85 hover:text-[#FDEED8]"
              >
                <Package className="w-4 h-4" strokeWidth={1.5} /> My Orders
              </Link>
              <Link
                href="/cart"
                className="mt-2 w-full py-3 bg-[#FDEED8] text-[#480612] text-center text-sm font-medium tracking-[0.02em] hover:bg-[#F3DEC2] transition-colors"
              >
                View Cart ({cartCount})
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
