'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import {
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
  ChevronDown,
  ArrowLeft,
} from 'lucide-react';
import { COLLECTIONS, formatINR, PRODUCTS } from '../data/catalog';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addItem } from '../store/cartSlice';
import { toggleWishlist, selectWishlistIds } from '../store/wishlistSlice';
import { openCartDrawer, showToast } from '../store/uiSlice';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector(selectWishlistIds);

  const product = PRODUCTS.find((p) => p.slug === slug);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>('details');

  useEffect(() => {
    setSelectedVariantIdx(0);
    setSelectedImageIdx(0);
    setQuantity(1);
    setOpenAccordion('details');
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-[70vh] bg-[#FDEED8] text-[#480612] flex flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-[34px] font-normal mb-3">Essential not found</h1>
        <p className="text-[14.5px] text-[#480612]/80 mb-8 max-w-md">
          The product you&apos;re looking for may have moved or is currently out of rotation.
        </p>
        <Link
          href="/collections"
          className="px-7 py-3 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium hover:bg-[#5E0B1A] transition-colors"
        >
          Browse All Essentials
        </Link>
      </div>
    );
  }

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const savings = Math.max(0, activeVariant.mrp - activeVariant.price);
  const savingsPct = activeVariant.mrp > 0 ? Math.round((savings / activeVariant.mrp) * 100) : 0;
  const isWishlisted = wishlistIds.includes(product.id);
  const collection = COLLECTIONS.find((c) => c.slug === product.category);
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 4);

  const handleAddToBag = (goCheckout = false) => {
    dispatch(
      addItem({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        variantId: activeVariant.id,
        variantLabel: activeVariant.label,
        price: activeVariant.price,
        mrp: activeVariant.mrp,
        image: product.image,
        quantity,
      })
    );
    if (goCheckout) {
      router.push('/checkout');
    } else {
      dispatch(openCartDrawer());
    }
  };

  return (
    <div className="bg-[#FDEED8] text-[#480612] min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 pb-6 flex items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12.5px] text-[#480612]/80">
          <Link href="/" className="hover:text-[#480612] transition-colors">
            Home
          </Link>
          <span>/</span>
          {collection && (
            <>
              <Link
                href={`/collections/${collection.slug}`}
                className="hover:text-[#480612] transition-colors"
              >
                {collection.title}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-[#480612] line-clamp-1">{product.name}</span>
        </nav>

        <button
          type="button"
          onClick={() => router.back()}
          className="hidden sm:inline-flex items-center gap-1.5 text-[12.5px] text-[#480612]/80 hover:text-[#480612] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
      </div>

      {/* Main Contiguous Purchase Module */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky Gallery Left */}
          <div className="lg:col-span-6 lg:sticky lg:top-[96px]">
            <div className="aspect-square bg-white overflow-hidden border border-[#480612]/20">
              <ResilientImage
                src={product.gallery[selectedImageIdx] ?? product.image}
                alt={product.name}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {product.gallery.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setSelectedImageIdx(i)}
                    className={`aspect-square overflow-hidden bg-white border transition-colors cursor-pointer ${
                      selectedImageIdx === i
                        ? 'border-[#480612]'
                        : 'border-[#480612]/20 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage src={img} alt={`${product.name} view ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Info Right */}
          <div className="lg:col-span-6 lg:pt-2">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#480612]/80">
                {product.brand}
              </p>
              <div className="flex items-center gap-1.5 text-[12.5px] text-[#480612] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#480612] text-[#480612]" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-[#480612]/80">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h1 className="mt-2.5 text-[30px] sm:text-[38px] font-normal leading-[1.15] tracking-[-0.02em]">
              {product.name}
            </h1>

            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#480612]/80 max-w-[540px]">
              {product.shortDescription}
            </p>

            {/* Price Row */}
            <div className="mt-6 pb-6 border-b border-[#480612]/20 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="text-[28px] font-semibold text-[#480612]">
                {formatINR(activeVariant.price)}
              </span>
              {activeVariant.mrp > activeVariant.price && (
                <>
                  <span className="text-[15px] text-[#480612]/80 line-through">
                    M.R.P {formatINR(activeVariant.mrp)}
                  </span>
                  <span className="text-[12.5px] font-medium text-[#266B53]">
                    Save {savingsPct}% ({formatINR(savings)})
                  </span>
                </>
              )}
              <span className="w-full text-[12px] text-[#480612]/80">Inclusive of all taxes</span>
            </div>

            {/* Variant Selector */}
            <div className="mt-6">
              <p className="text-[12px] uppercase tracking-[0.12em] text-[#480612]/80 mb-3">
                Select Size: <span className="text-[#480612] font-medium">{activeVariant.label}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`px-5 py-2.5 text-[13px] border transition-colors cursor-pointer ${
                      selectedVariantIdx === idx
                        ? 'border-[#480612] bg-[#480612] text-[#FDEED8] font-medium'
                        : 'border-[#480612]/30 bg-transparent text-[#480612] hover:border-[#480612]'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center border border-[#480612]/30 bg-[#FEF4E6] self-start sm:self-stretch">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-12 flex items-center justify-center hover:bg-[#F3DEC2] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-[14px] font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-11 h-12 flex items-center justify-center hover:bg-[#F3DEC2] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAddToBag(false)}
                className="flex-1 h-12 bg-[#480612] text-[#FDEED8] text-[13.5px] font-medium tracking-[0.02em] hover:bg-[#5E0B1A] transition-colors cursor-pointer"
              >
                Add to Bag — {formatINR(activeVariant.price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => {
                  dispatch(toggleWishlist(product.id));
                  dispatch(
                    showToast({
                      message: isWishlisted
                        ? `Removed ${product.name} from saved`
                        : `Saved ${product.name}`,
                    })
                  );
                }}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save product'}
                className="w-12 h-12 shrink-0 border border-[#480612]/30 flex items-center justify-center hover:border-[#480612] transition-colors cursor-pointer"
              >
                <Heart
                  className="w-4 h-4 text-[#480612]"
                  strokeWidth={1.6}
                  fill={isWishlisted ? '#480612' : 'none'}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleAddToBag(true)}
              className="mt-3 w-full h-12 border border-[#480612] text-[#480612] text-[13.5px] font-medium tracking-[0.02em] hover:bg-[#480612] hover:text-[#FDEED8] transition-colors cursor-pointer"
            >
              Buy Now
            </button>

            {/* Trust Strip */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-t border-b border-[#480612]/20">
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 mt-0.5 text-[#480612] shrink-0" strokeWidth={1.6} />
                <p className="text-[12.5px] text-[#480612]/80">
                  <span className="text-[#480612] font-medium block">Complimentary shipping</span>
                  On orders above ₹999. Dispatched within 24 hours.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 mt-0.5 text-[#480612] shrink-0" strokeWidth={1.6} />
                <p className="text-[12.5px] text-[#480612]/80">
                  <span className="text-[#480612] font-medium block">100% Authentic curation</span>
                  Sourced directly from authorized brand partners.
                </p>
              </div>
            </div>

            {/* Accordion Details */}
            <div className="divide-y divide-[#480612]/20 border-b border-[#480612]/20">
              {[
                {
                  id: 'details',
                  title: 'Formulation Overview',
                  content: (
                    <div className="text-[14px] leading-[1.7] text-[#480612]/80 space-y-3">
                      <p>{product.description}</p>
                      <p className="text-[12.5px] text-[#480612]">
                        Best suited for: {product.skinConcerns.join(' · ')}
                      </p>
                    </div>
                  ),
                },
                {
                  id: 'ingredients',
                  title: 'Key Ingredients',
                  content: (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13.5px] text-[#480612]/80">
                      {product.keyIngredients.map((ing) => (
                        <li key={ing} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#480612]" />
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: 'ritual',
                  title: 'How to Use',
                  content: (
                    <ol className="space-y-2.5 text-[13.5px] leading-[1.65] text-[#480612]/80">
                      {product.howToUse.map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="font-medium text-[#480612] tabular-nums">
                            0{i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  ),
                },
              ].map((sec) => {
                const isOpen = openAccordion === sec.id;
                return (
                  <div key={sec.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : sec.id)}
                      className="w-full py-5 flex items-center justify-between text-left text-[15px] font-medium text-[#480612] cursor-pointer"
                    >
                      <span>{sec.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pb-6">{sec.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      {product.reviews.length > 0 && (
        <section className="border-t border-[#480612]/20 bg-[#FEF4E6] py-[100px]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <h2 className="text-[28px] sm:text-[34px] font-normal tracking-[-0.02em] mb-10">
              Customer Impressions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {product.reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="p-7 bg-[#FDEED8] border border-[#480612]/20 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-0.5 text-[#480612]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[12px] text-[#480612]/80">{rev.date}</span>
                    </div>
                    <h3 className="text-[16px] font-semibold text-[#480612] mb-2">
                      {rev.title}
                    </h3>
                    <p className="text-[14px] leading-[1.65] text-[#480612]/80">{rev.body}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#480612]/20 text-[12.5px] text-[#480612]/80">
                    <span className="font-medium text-[#480612]">{rev.author}</span> ·{' '}
                    {rev.location}
                    {rev.verified && <span> · Verified buyer</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      <section className="bg-[#480612] text-[#FDEED8] py-[100px]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-end justify-between gap-4 mb-12">
            <h2 className="text-[28px] sm:text-[36px] font-normal tracking-[-0.02em]">
              Pair It With
            </h2>
            <Link
              href="/collections"
              className="text-[13px] text-[#FDEED8]/80 hover:text-[#FDEED8] underline underline-offset-4"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} variant="dark" compact />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
