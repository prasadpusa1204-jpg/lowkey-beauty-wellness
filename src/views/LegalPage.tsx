'use client';

import React from 'react';
import Link from 'next/link';

interface LegalPageProps {
  type: 'terms' | 'privacy';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const isTerms = type === 'terms';

  return (
    <div className="bg-[#FDEED8] text-[#480612] py-[100px]">
      <div className="max-w-[780px] mx-auto px-6 sm:px-10">
        <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#480612]/80 mb-3">
          Legal · Updated December 2026
        </p>
        <h1 className="text-[36px] sm:text-[46px] font-normal tracking-[-0.02em] pb-8 border-b border-[#480612]/20">
          {isTerms ? 'Terms of Service' : 'Privacy Policy'}
        </h1>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.8] text-[#480612]/80">
          {isTerms ? (
            <>
              <section>
                <h2 className="text-[20px] font-normal text-[#480612] mb-2">
                  1. Curated Essentials &amp; Pricing
                </h2>
                <p>
                  All prices listed on Lowkey are shown in Indian Rupees (INR) and include
                  applicable taxes. Product availability, limited-time offers, and pricing
                  may be updated without prior notice prior to order confirmation.
                </p>
              </section>
              <section>
                <h2 className="text-[20px] font-normal text-[#480612] mb-2">
                  2. Shipping &amp; Returns
                </h2>
                <p>
                  Orders above ₹999 qualify for complimentary standard shipping across India.
                  Unopened items in original packaging may be returned within 7 days of
                  delivery by contacting info@lowkeycare.com.
                </p>
              </section>
              <section>
                <h2 className="text-[20px] font-normal text-[#480612] mb-2">
                  3. Product Guidance
                </h2>
                <p>
                  Editorial journal notes and product descriptions are intended for general
                  skincare and wellness education and do not substitute for individualized
                  medical advice.
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-[20px] font-normal text-[#480612] mb-2">
                  1. Information We Collect
                </h2>
                <p>
                  When you save items to your bag, place an order, or reach our curation desk,
                  we store only the details needed to fulfill and personalize your experience.
                  In this storefront preview, cart, wishlist, and order summaries are stored
                  locally in your browser.
                </p>
              </section>
              <section>
                <h2 className="text-[20px] font-normal text-[#480612] mb-2">
                  2. How We Use Your Details
                </h2>
                <p>
                  Contact and delivery details are used solely to coordinate shipments, share
                  order confirmations, and respond to skincare or support inquiries. We never
                  sell personal information to third parties.
                </p>
              </section>
              <section>
                <h2 className="text-[20px] font-normal text-[#480612] mb-2">
                  3. Contact Us
                </h2>
                <p>
                  For privacy questions, write to info@lowkeycare.com or call +91 9959030153
                  at Ecil Main Road, Telangana, India.
                </p>
              </section>
            </>
          )}
        </div>

        <div className="mt-12 pt-8 border-t border-[#480612]/20">
          <Link href="/" className="text-[13.5px] font-medium underline underline-offset-4">
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
};
