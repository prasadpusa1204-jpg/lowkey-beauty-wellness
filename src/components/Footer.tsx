'use client';

import React from 'react';
import Link from 'next/link';
import { LowkeyWordmark, DiamondStar } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#480612] text-[#FDEED8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-[100px] pb-10">
        {/* Top Wordmark + Hairline + 4-Point Diamond Star */}
        <div className="flex items-center gap-6 sm:gap-12 pb-12">
          <Link href="/" className="shrink-0 text-[#FDEED8]" aria-label="Lowkey home">
            <LowkeyWordmark className="h-10 sm:h-12 w-auto -mt-1.5" />
          </Link>
          <div className="flex-1 flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-[#FDEED8]/20" />
            <DiamondStar className="w-4 h-4 text-[#FDEED8] shrink-0" />
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 sm:pb-20">
          {/* Brand Summary + Social */}
          <div className="md:col-span-6 lg:col-span-5">
            <p className="text-[13.5px] leading-[1.7] text-[#FDEED8]/80 max-w-[380px]">
              Discover thoughtfully curated beauty, healthcare and wellness
              essentials. We&apos;re here to help you make every day a little
              more meaningful with care that feels personal.
            </p>

            <div className="mt-8">
              <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#FDEED8]/90 mb-3.5">
                <DiamondStar className="w-3 h-3 text-[#FDEED8]" />
                <span>FOLLOW US ON:</span>
              </div>
              <div className="flex items-center gap-3">
                {[
                  {
                    label: 'Facebook',
                    href: 'https://facebook.com',
                    svg: (
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                        <path d="M13.5 22v-9h3l.5-3.5h-3.5V7.2c0-1 .3-1.7 1.8-1.7h1.9V2.4c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.6H7v3.5h3v9h3.5z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'X',
                    href: 'https://x.com',
                    svg: (
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'Instagram',
                    href: 'https://instagram.com',
                    svg: (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    ),
                  },
                  {
                    label: 'Google',
                    href: 'https://google.com',
                    svg: (
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                        <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z" />
                      </svg>
                    ),
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-7 h-7 bg-[#FDEED8] text-[#480612] flex items-center justify-center rounded-[2px] hover:bg-[#F3DEC2] transition-colors"
                  >
                    {social.svg}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Link Columns */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-col sm:flex-row md:justify-end gap-12 sm:gap-20 lg:gap-24">
            <div>
              <h3 className="text-[13px] font-semibold tracking-[0.02em] text-[#FDEED8] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#FDEED8]/80">
                <li>
                  <Link href="/collections/skincare" className="hover:text-[#FDEED8] transition-colors">
                    Skincare
                  </Link>
                </li>
                <li>
                  <Link href="/collections/healthcare" className="hover:text-[#FDEED8] transition-colors">
                    Healthcare
                  </Link>
                </li>
                <li>
                  <Link href="/collections/wellness" className="hover:text-[#FDEED8] transition-colors">
                    Wellness
                  </Link>
                </li>
                <li>
                  <Link href="/collections/body-care" className="hover:text-[#FDEED8] transition-colors">
                    Body Care
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-[#FDEED8] transition-colors">
                    Our Journal
                  </Link>
                </li>
                <li>
                  <Link href="/orders" className="hover:text-[#FDEED8] transition-colors">
                    Track Orders
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold tracking-[0.02em] text-[#FDEED8] mb-4">
                Contact Info
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#FDEED8]/80">
                <li>
                  <a href="tel:+919959030153" className="hover:text-[#FDEED8] transition-colors tabular-nums">
                    +91 9959030153
                  </a>
                </li>
                <li>
                  <a href="mailto:info@lowkeycare.com" className="hover:text-[#FDEED8] transition-colors">
                    info@lowkeycare.com
                  </a>
                </li>
                <li>Ecil Main Road, Telangana, India</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-[#FDEED8]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#FDEED8]/80">
          <p>Copyright © 2026. All Rights Reserved</p>
          <div className="flex items-center gap-4">
            <Link href="/legal/terms" className="hover:text-[#FDEED8] transition-colors">
              Terms of Service
            </Link>
            <span className="text-[#FDEED8]/25">|</span>
            <Link href="/legal/privacy" className="hover:text-[#FDEED8] transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
