'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { COLLECTIONS, CollectionSlug, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { DiamondStar } from '../components/BrandMark';
import { ResilientImage } from '../components/ResilientImage';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const CollectionsPage: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const router = useRouter();

  const activeCategory: CollectionSlug | 'all' =
    category && COLLECTIONS.some((c) => c.slug === category)
      ? (category as CollectionSlug)
      : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedConcern, setSelectedConcern] = useState<string>('All');

  const collectionInfo =
    activeCategory === 'all'
      ? null
      : COLLECTIONS.find((c) => c.slug === activeCategory) ?? null;

  const allConcerns = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS.forEach((p) => {
      if (activeCategory === 'all' || p.category === activeCategory) {
        p.skinConcerns.forEach((c) => set.add(c));
      }
    });
    return ['All', ...Array.from(set)];
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (selectedConcern !== 'All' && !p.skinConcerns.includes(selectedConcern)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
        );
      }
      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [activeCategory, searchQuery, sortBy, selectedConcern]);

  const handleCategoryChange = (slug: CollectionSlug | 'all') => {
    setSelectedConcern('All');
    if (slug === 'all') {
      router.push('/collections');
    } else {
      router.push(`/collections/${slug}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDEED8] text-[#480612]">
      {/* Editorial Oxblood Collection Hero */}
      <section className="bg-[#480612] text-[#FDEED8]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-[100px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[12px] tracking-[0.12em] uppercase text-[#FDEED8]/80 mb-4">
                <Link href="/" className="hover:text-[#FDEED8] transition-colors">
                  Home
                </Link>
                <span>/</span>
                <span className="text-[#FDEED8]">
                  {collectionInfo ? collectionInfo.title : 'All Essentials'}
                </span>
              </div>

              <h1 className="text-[38px] sm:text-[50px] lg:text-[58px] font-normal leading-[1.08] tracking-[-0.02em] [text-wrap:balance]">
                {collectionInfo ? collectionInfo.title : 'Curated Essentials'}
              </h1>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#FDEED8]/80 max-w-[540px]">
                {collectionInfo
                  ? collectionInfo.description
                  : 'Explore thoughtfully curated skincare, healthcare, wellness, and body care rituals selected for visible calm and lasting efficacy.'}
              </p>

              <div className="mt-6 flex items-center gap-3 text-[12.5px] text-[#FDEED8]/80">
                <DiamondStar className="w-3 h-3 text-[#FDEED8]" />
                <span className="tabular-nums">
                  {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'essential' : 'essentials'} curated
                </span>
              </div>
            </div>

            {collectionInfo && (
              <div className="lg:col-span-5 hidden lg:block">
                <div className="aspect-[16/10] overflow-hidden bg-[#33040C]">
                  <ResilientImage
                    src={collectionInfo.image}
                    alt={collectionInfo.title}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Navigation Toolbar */}
      <section className="sticky top-[74px] z-30 bg-[#FDEED8]/95 backdrop-blur-sm border-b border-[#480612]/20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`text-[13.5px] pb-1 whitespace-nowrap shrink-0 border-b transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'border-[#480612] text-[#480612] font-semibold'
                  : 'border-transparent text-[#480612]/80 hover:text-[#480612]'
              }`}
            >
              All
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => handleCategoryChange(col.slug)}
                className={`text-[13.5px] pb-1 whitespace-nowrap shrink-0 border-b transition-colors cursor-pointer ${
                  activeCategory === col.slug
                    ? 'border-[#480612] text-[#480612] font-semibold'
                    : 'border-transparent text-[#480612]/80 hover:text-[#480612]'
                }`}
              >
                {col.title}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-[220px]">
              <Search
                className="w-4 h-4 text-[#480612]/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search essentials..."
                aria-label="Search essentials"
                className="w-full pl-9 pr-8 py-2 bg-[#FEF4E6] border border-[#480612]/20 text-[13px] text-[#480612] placeholder:text-[#480612]/80 focus:outline-none focus:border-[#480612]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#480612]/80 hover:text-[#480612] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#480612]/80" strokeWidth={1.6} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="bg-[#FEF4E6] border border-[#480612]/20 px-3 py-2 text-[13px] text-[#480612] focus:outline-none focus:border-[#480612] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Concern Filter Strip + Product Grid */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-[100px]">
        {allConcerns.length > 2 && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-8 mb-10 border-b border-[#480612]/20">
            <span className="text-[11.5px] uppercase tracking-[0.12em] text-[#480612]/80">
              Concern:
            </span>
            {allConcerns.map((concern) => (
              <button
                key={concern}
                type="button"
                onClick={() => setSelectedConcern(concern)}
                className={`text-[13px] transition-colors cursor-pointer ${
                  selectedConcern === concern
                    ? 'text-[#480612] font-semibold underline underline-offset-4'
                    : 'text-[#480612]/80 hover:text-[#480612]'
                }`}
              >
                {concern}
              </button>
            ))}
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-[22px] font-normal text-[#480612] mb-2">
              No essentials match your filters
            </p>
            <p className="text-[14px] text-[#480612]/80 mb-6">
              Try clearing your search term or selecting another collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedConcern('All');
                handleCategoryChange('all');
              }}
              className="px-6 py-3 bg-[#480612] text-[#FDEED8] text-[13px] font-medium hover:bg-[#5E0B1A] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="light" />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
