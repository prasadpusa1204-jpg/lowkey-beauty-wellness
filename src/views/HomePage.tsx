'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  FlaskConical,
  Leaf,
  Box,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { JOURNAL_CATEGORIES } from '../data/journal';
import { TESTIMONIALS } from '../data/testimonials';
import { DiamondCluster, DiamondStar, JournalStars } from '../components/BrandMark';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

export const HomePage: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const currentQuote = TESTIMONIALS[activeTestimonial];

  const scrollCarousel = (direction: 'prev' | 'next') => {
    if (!carouselRef.current) return;
    const distance = carouselRef.current.clientWidth * 0.65;
    carouselRef.current.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[calc(100svh-74px)] sm:min-h-[640px] lg:min-h-[760px] lg:max-h-[860px] xl:min-h-[820px] bg-[#480612] text-[#FDEED8] flex items-stretch overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src="/assets/aistudio/front-view-woman-posing-with-beautiful-roses_a258225c.jpg"
            alt="Woman framed by deep crimson velvet roses"
            loading="eager"
            className="w-full h-full object-cover object-[50%_26%] sm:object-[50%_30%] lg:object-[50%_34%]"
          />
          {/* Balanced oxblood scrims: leave her face luminous in the center while guaranteeing contrast for corner copy */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#480612]/78 via-[#480612]/10 to-[#480612]/90 md:hidden" />
          <div className="hidden md:block absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_50%_46%,transparent_0%,rgba(72,6,18,0.42)_68%,rgba(72,6,18,0.82)_100%)]" />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#480612]/72 via-transparent to-[#480612]/70" />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#480612]/78 via-transparent to-[#480612]/38" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-14 py-12 sm:py-16 lg:py-[100px] flex flex-col justify-between gap-16 sm:gap-20">
          {/* Upper Left Kicker + Hairline + Diamond */}
          <div className="max-w-[520px] xl:max-w-[560px]">
            <div className="flex items-center gap-3 sm:gap-4 mb-3.5 sm:mb-5">
              <span className="text-[12.5px] sm:text-[15px] font-normal tracking-[0.02em] text-[#FDEED8]/80 whitespace-nowrap">
                The Future Of Beauty and Wellness
              </span>
              <span className="block h-[1px] flex-1 max-w-[160px] bg-[#FDEED8]/45" />
              <DiamondStar className="w-3 h-3 text-[#FDEED8] shrink-0" />
            </div>

            <h1 className="font-heading text-[clamp(2.25rem,5vw,4.35rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#FDEED8] [text-wrap:balance] drop-shadow-[0_2px_18px_rgba(40,3,10,0.45)]">
              Beauty Beyond
              <br />
              The Surface.
            </h1>
          </div>

          {/* Lower Right Copy Block + CTA */}
          <div className="w-full md:w-auto md:self-end max-w-[390px] lg:max-w-[420px]">
            <p className="text-[15.5px] sm:text-[17px] font-normal leading-[1.6] text-[#FDEED8]/80 mb-6 sm:mb-7 drop-shadow-[0_1px_12px_rgba(40,3,10,0.5)]">
              Elevate your everyday rituals with thoughtfully curated skincare,
              healthcare and wellness essentials. Where advanced science meets
              the art of self-care.
            </p>
            <Link
              href="/collections"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 bg-[#FDEED8] text-[#480612] text-[14.5px] font-medium tracking-[0.02em] hover:bg-[#F3DEC2] transition-colors duration-200"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THE LOWKEY DIFFERENCE */}
      <section className="bg-[#480612] text-[#FDEED8] py-[100px]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-[600px] mx-auto mb-16 sm:mb-20">
            <h2 className="font-heading text-[32px] sm:text-[42px] lg:text-[46px] font-normal tracking-[-0.015em] leading-[1.15] text-[#FDEED8]">
              The Lowkey Difference
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#FDEED8]/80 leading-[1.6]">
              Thoughtfully selected essentials for a more considered approach to
              everyday care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#FDEED8]/15">
            {[
              {
                icon: ShieldCheck,
                title: 'Quality Assured',
                description: 'Carefully curated products for everyday wellness.',
              },
              {
                icon: FlaskConical,
                title: 'Science Inspired',
                description: 'Thoughtfully crafted formulations backed by science.',
              },
              {
                icon: Leaf,
                title: 'Mindful Wellness',
                description: 'A balanced approach to better everyday self-care.',
              },
              {
                icon: Box,
                title: 'Careful Delivery',
                description: 'A smooth and seamless shopping experience, always.',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex flex-col items-center text-center px-6 py-8 sm:py-6 ${
                    index === 2 ? 'sm:border-l-0 lg:border-l lg:border-[#FDEED8]/15' : ''
                  }`}
                >
                  <Icon className="w-6 h-6 text-[#FDEED8] mb-4" strokeWidth={1.6} />
                  <h3 className="font-heading text-[18px] font-normal tracking-[0.005em] text-[#FDEED8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#FDEED8]/80 max-w-[230px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DISCOVER YOUR DAILY ESSENTIALS */}
      <section className="bg-[#FDEED8] text-[#480612] py-[100px]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-[580px] mx-auto mb-14 sm:mb-16">
            <h2 className="font-heading text-[32px] sm:text-[42px] lg:text-[46px] font-normal tracking-[-0.015em] leading-[1.15] text-[#480612] [text-wrap:balance]">
              Discover Your Daily Essentials
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#480612]/80">
              Explore thoughtfully curated collections designed around your everyday needs
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {COLLECTIONS.map((collection) => (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="group block"
              >
                <div className="aspect-square overflow-hidden bg-[#F3DEC2]">
                  <ResilientImage
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="font-heading mt-4 text-[18px] font-normal text-[#480612] group-hover:underline underline-offset-4">
                  {collection.title}
                </h3>
                <p className="mt-1 text-[14.5px] text-[#480612]/80">{collection.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE MOST LOVED ESSENTIALS (Peeking Horizontal Carousel) */}
      <section className="bg-[#480612] text-[#FDEED8] py-[100px] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-[540px]">
              <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-normal tracking-[-0.02em] leading-[1.15]">
                The Most Loved Essentials
              </h2>
              <p className="mt-3.5 text-[14.5px] sm:text-[15px] text-[#FDEED8]/80 leading-[1.6]">
                Discover products loved for everyday beauty and wellness. Explore
                skincare and body care essentials for your daily self-care routine.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel('prev')}
                aria-label="Scroll previous products"
                className="w-10 h-10 border border-[#FDEED8]/30 flex items-center justify-center text-[#FDEED8] hover:bg-[#FDEED8] hover:text-[#480612] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('next')}
                aria-label="Scroll next products"
                className="w-10 h-10 border border-[#FDEED8]/30 flex items-center justify-center text-[#FDEED8] hover:bg-[#FDEED8] hover:text-[#480612] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        {/* Full-bleed right-edge peeking track */}
        <div className="max-w-[1440px] mx-auto">
          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 sm:px-10 lg:pl-14 lg:pr-14 pb-2"
          >
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="w-[78vw] sm:w-[44vw] md:w-[32vw] lg:w-[22.8%] min-w-[270px] shrink-0 snap-start"
              >
                <ProductCard product={product} variant="dark" compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR PHILOSOPHY */}
      <section className="bg-[#FDEED8] text-[#480612] py-[100px]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="relative pb-0 lg:pb-24">
            {/* Wide Botanical Feature Photograph */}
            <div className="w-full aspect-[16/10] sm:aspect-[16/8.2] overflow-hidden bg-[#F3DEC2]">
              <ResilientImage
                src="/src/assets/images/philosophy_blossom_bottle_1798708730946.jpg"
                alt="Frosted botanical skincare bottle framed by coral spring blossoms"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Overlapping Deep Oxblood Editorial Card */}
            <div className="relative lg:absolute lg:left-0 lg:bottom-0 w-full lg:w-[52%] xl:w-[49%] bg-[#480612] text-[#FDEED8] p-8 sm:p-12 lg:p-14">
              {/* Top-Right Geometric Diamond Cluster Motif */}
              <DiamondCluster className="hidden sm:block absolute top-8 right-8 w-11 h-20 text-[#FDEED8]/95" />

              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#FDEED8]/80 mb-5">
                Our Philosophy
              </p>
              <h2 className="font-heading text-[32px] sm:text-[40px] lg:text-[46px] font-normal leading-[1.12] tracking-[-0.015em] text-[#FDEED8] max-w-[420px] [text-wrap:balance]">
                Care Is An Art. Make It Yours.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.65] text-[#FDEED8]/80 max-w-[410px]">
                We believe beauty and well-being deserve thoughtful attention,
                meaningful choices and a little more intention.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FDEED8] group"
              >
                <span className="group-hover:underline underline-offset-4">
                  Discover Our Story
                </span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. JOURNAL */}
      <section className="bg-[#FDEED8] text-[#480612] py-[100px]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="mb-8">
            <p className="text-[16px] font-normal text-[#480612] mb-2">Journal</p>
            <JournalStars className="text-[#480612]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            {/* Left Portrait Image */}
            <div className="lg:col-span-5">
              <div className="aspect-[5/6] h-full overflow-hidden bg-[#F3DEC2]">
                <ResilientImage
                  src="/src/assets/images/journal_daisy_portrait.jpg"
                  alt="Editorial skincare portrait with white daisy and soft cleansing foam"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Editorial Category Rows */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="divide-y divide-[#480612]/20 border-t border-b border-[#480612]/20">
                {JOURNAL_CATEGORIES.map((item) => (
                  <Link
                    key={item.category}
                    href={`/journal?category=${encodeURIComponent(item.category)}`}
                    className="group py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start hover:bg-[#F3DEC2]/60 transition-colors px-2 -mx-2"
                  >
                    <h3 className="font-heading sm:col-span-5 text-[24px] sm:text-[28px] font-normal tracking-[-0.01em] text-[#480612] group-hover:translate-x-1 transition-transform duration-200">
                      {item.category}
                    </h3>
                    <p className="sm:col-span-7 text-[15.5px] leading-[1.6] text-[#480612]/80">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>

              <div className="pt-10 lg:pt-12">
                <Link
                  href="/journal"
                  className="inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#480612] group"
                >
                  <span className="group-hover:underline underline-offset-4">
                    Explore The Journal
                  </span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL CAROUSEL */}
      <section className="bg-[#FDEED8] text-[#480612] py-[100px]">
        <div className="max-w-[920px] mx-auto px-6 text-center">
          <div
            className="font-serif text-[72px] leading-none text-[#480612] select-none mb-2"
            aria-hidden="true"
          >
            &ldquo;
          </div>

          <h2 className="text-[30px] sm:text-[40px] lg:text-[46px] font-normal tracking-[-0.02em] leading-[1.18] text-[#480612] [text-wrap:balance] min-h-[2.4em] flex items-center justify-center">
            {currentQuote.headline}
          </h2>

          <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.7] text-[#480612]/80 max-w-[600px] mx-auto min-h-[3.4em]">
            {currentQuote.quote}
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="h-[1px] w-8 bg-[#480612]/20" aria-hidden="true" />
            <div>
              <p className="text-[15px] font-semibold text-[#480612]">
                {currentQuote.author}
              </p>
              <p className="text-[12.5px] text-[#480612]/80 mt-0.5">
                {currentQuote.location}
              </p>
            </div>
            <span className="h-[1px] w-8 bg-[#480612]/20" aria-hidden="true" />
          </div>

          {/* 5 Interactive Pagination Dots */}
          <div
            className="mt-8 flex items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Customer testimonials"
          >
            {TESTIMONIALS.map((t, index) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTestimonial === index}
                aria-label={`View testimonial from ${t.author}`}
                onClick={() => setActiveTestimonial(index)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  activeTestimonial === index
                    ? 'w-2.5 bg-[#480612]'
                    : 'w-2 bg-[#480612]/30 hover:bg-[#480612]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
