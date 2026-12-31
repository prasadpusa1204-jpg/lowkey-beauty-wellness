'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalCategory } from '../data/journal';
import { JournalStars } from '../components/BrandMark';
import { ResilientImage } from '../components/ResilientImage';

const FILTER_OPTIONS: ('All' | JournalCategory)[] = ['All', 'Skincare', 'Wellness', 'Beauty'];

export const JournalPage: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const param = searchParams.get('category') as JournalCategory | null;
  const activeCategory: 'All' | JournalCategory =
    param && ['Skincare', 'Wellness', 'Beauty'].includes(param) ? param : 'All';

  const filtered =
    activeCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === activeCategory);

  const leadArticle = filtered[0];
  const restArticles = filtered.slice(1);

  return (
    <div className="bg-[#FDEED8] text-[#480612] min-h-screen">
      {/* Header */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-[100px] border-b border-[#480612]/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <JournalStars className="text-[#480612] mb-4" />
            <h1 className="text-[40px] sm:text-[52px] font-normal tracking-[-0.02em] leading-[1.08]">
              The Lowkey Journal
            </h1>
            <p className="mt-4 text-[15px] text-[#480612]/80 max-w-[520px] leading-[1.65]">
              Thoughtful essays, ingredient notes, and calm rituals on skincare,
              wellness, and considered everyday living.
            </p>
          </div>

          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-1">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() =>
                  opt === 'All' ? router.push('/journal') : router.push(`/journal?category=${encodeURIComponent(opt)}`)
                }
                className={`text-[13.5px] pb-1 border-b whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeCategory === opt
                    ? 'border-[#480612] text-[#480612] font-semibold'
                    : 'border-transparent text-[#480612]/80 hover:text-[#480612]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Lead Article */}
      {leadArticle && (
        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-[100px]">
          <Link
            href={`/journal/${leadArticle.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#F3DEC2]">
              <ResilientImage
                src={leadArticle.image}
                alt={leadArticle.title}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[12px] text-[#480612]/80 mb-3">
                {leadArticle.category} · {leadArticle.readTime} · {leadArticle.date}
              </p>
              <h2 className="text-[30px] sm:text-[40px] font-normal leading-[1.15] tracking-[-0.02em] group-hover:underline underline-offset-4">
                {leadArticle.title}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#480612]/80 max-w-[500px]">
                {leadArticle.summary}
              </p>
              <p className="mt-4 text-[13px] text-[#480612]">By {leadArticle.author}</p>
              <span className="mt-8 inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#480612]">
                Read Article
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* Remaining Articles Grid */}
      {restArticles.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-[100px]">
          <div className="border-t border-[#480612]/20 pt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {restArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F3DEC2]">
                  <ResilientImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-5 text-[12px] text-[#480612]/80">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-2 text-[22px] font-normal leading-[1.25] text-[#480612] group-hover:underline underline-offset-4">
                  {article.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#480612]/80 line-clamp-3">
                  {article.summary}
                </p>
                <span className="mt-5 text-[12px] text-[#480612] font-medium">
                  {article.date}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
