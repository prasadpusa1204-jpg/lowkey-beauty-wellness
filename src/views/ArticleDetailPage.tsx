'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';
import { PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-[65vh] bg-[#FDEED8] text-[#480612] flex flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-[32px] font-normal mb-3">Story not found</h1>
        <Link
          href="/journal"
          className="px-6 py-3 bg-[#480612] text-[#FDEED8] text-[13px] font-medium"
        >
          Back to Journal
        </Link>
      </div>
    );
  }

  const featuredProducts = PRODUCTS.filter((p) =>
    article.featuredProductSlugs.includes(p.slug)
  );

  return (
    <div className="bg-[#FDEED8] text-[#480612]">
      <article className="max-w-[920px] mx-auto px-6 sm:px-10 py-[100px]">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-[12.5px] text-[#480612]/80 hover:text-[#480612] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Journal</span>
        </Link>

        <p className="text-[12.5px] text-[#480612]/80 mb-4">
          {article.category} · {article.readTime} · {article.date}
        </p>

        <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.12] tracking-[-0.02em] [text-wrap:balance]">
          {article.title}
        </h1>

        <p className="mt-5 text-[16px] leading-[1.65] text-[#480612]/80">{article.summary}</p>
        <p className="mt-4 text-[13.5px] font-medium text-[#480612]">By {article.author}</p>

        <div className="mt-10 aspect-[16/10] overflow-hidden bg-[#F3DEC2]">
          <ResilientImage
            src={article.image}
            alt={article.title}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-12 space-y-6 max-w-[680px] mx-auto text-[16.5px] leading-[1.85] text-[#480612]/90">
          {article.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </article>

      {featuredProducts.length > 0 && (
        <section className="bg-[#480612] text-[#FDEED8] py-[100px]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <h2 className="text-[28px] sm:text-[34px] font-normal mb-10">
              Mentioned In This Story
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((p) => (
                <ProductCard key={p.id} product={p} variant="dark" compact />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
