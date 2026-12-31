'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, FlaskConical, Leaf, ShieldCheck, Box } from 'lucide-react';
import { DiamondCluster, DiamondStar } from '../components/BrandMark';
import { ResilientImage } from '../components/ResilientImage';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FDEED8] text-[#480612]">
      {/* Hero Banner */}
      <section className="bg-[#480612] text-[#FDEED8] py-[100px]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-[#FDEED8]/80 mb-5">
              <span>Our Philosophy</span>
              <DiamondStar className="w-3 h-3 text-[#FDEED8]" />
            </div>
            <h1 className="text-[40px] sm:text-[52px] lg:text-[60px] font-normal leading-[1.08] tracking-[-0.02em] [text-wrap:balance]">
              Care Is An Art. Make It Yours.
            </h1>
            <p className="mt-6 text-[15.5px] leading-[1.7] text-[#FDEED8]/80 max-w-[500px]">
              Lowkey was founded with a quiet conviction: everyday skincare,
              healthcare, and wellness should feel calm, intentional, and
              grounded in real science — never loud, rushed, or overwhelming.
            </p>
            <Link
              href="/collections"
              className="mt-9 inline-flex items-center gap-3 px-7 py-3 bg-[#FDEED8] text-[#480612] text-[13.5px] font-medium hover:bg-[#F3DEC2] transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-[#33040C]">
              <ResilientImage
                src="/src/assets/images/about_atelier_ritual_1798708731555.jpg"
                alt="Lowkey curated apothecary skincare flatlay on warm travertine stone"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story Chapters */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-[100px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-4">
            <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#480612]/80 mb-3">
              How We Curate
            </p>
            <h2 className="text-[32px] sm:text-[38px] font-normal leading-[1.15] tracking-[-0.02em]">
              Fewer Bottles. Better Rituals.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-10 divide-y divide-[#480612]/20">
            {[
              {
                num: '01',
                title: 'Formulation Integrity First',
                body: 'Every product that enters the Lowkey collection is reviewed for active ingredient concentration, barrier compatibility, and everyday comfort across humid and dry climates alike.',
              },
              {
                num: '02',
                title: 'Honest, Transparent Sourcing',
                body: 'We partner exclusively with trusted global laboratories and authorized distributors so every serum, cleanser, and daily supplement you receive is verifiably authentic and fresh.',
              },
              {
                num: '03',
                title: 'Considered Presentation & Delivery',
                body: 'From our Ecil Main Road atelier in Telangana to doorsteps across India, every parcel is packed with care to arrive calmly, safely, and ready to become part of your daily ritual.',
              },
            ].map((item) => (
              <div key={item.num} className="pt-10 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-4">
                <span className="sm:col-span-2 text-[13px] font-medium text-[#480612]/80 tabular-nums">
                  {item.num}.
                </span>
                <div className="sm:col-span-10">
                  <h3 className="text-[22px] font-normal text-[#480612] mb-3">{item.title}</h3>
                  <p className="text-[15px] leading-[1.7] text-[#480612]/80 max-w-[600px]">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Pillars Dark Band */}
      <section className="bg-[#480612] text-[#FDEED8] py-[100px] relative overflow-hidden">
        <DiamondCluster className="hidden lg:block absolute top-12 right-12 w-12 h-24 text-[#FDEED8]/15" />
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-[520px] mb-14">
            <h2 className="text-[32px] sm:text-[42px] font-normal leading-[1.15] tracking-[-0.02em]">
              The Four Principles Behind Every Shelf
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#FDEED8]/15">
            {[
              { icon: ShieldCheck, title: 'Quality Assured', text: 'Batch-verified essentials chosen for reliability.' },
              { icon: FlaskConical, title: 'Science Inspired', text: 'Clinically studied actives paired with soothing bases.' },
              { icon: Leaf, title: 'Mindful Wellness', text: 'Supporting calm rhythms for body and mind.' },
              { icon: Box, title: 'Careful Delivery', text: 'Protected, plastic-conscious packaging to your door.' },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="px-6 py-8 first:pl-0">
                  <Icon className="w-6 h-6 text-[#FDEED8] mb-4" strokeWidth={1.6} />
                  <h3 className="text-[17px] font-medium mb-2">{pillar.title}</h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#FDEED8]/80">{pillar.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visit / Contact CTA */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-[100px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10] overflow-hidden bg-[#F3DEC2]">
            <ResilientImage
              src="/src/assets/images/philosophy_blossom_bottle_1798708730946.jpg"
              alt="Frosted botanical bottle with spring blossoms"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#480612]/80 mb-4">
              Get In Touch
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-normal leading-[1.15] tracking-[-0.02em] mb-4">
              Questions About Your Routine?
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#480612]/80 mb-6 max-w-[460px]">
              Reach our curation desk for personalized routine pairings, order
              assistance, or wholesale inquiries.
            </p>
            <div className="space-y-1.5 text-[14px] text-[#480612] mb-8">
              <p>Ecil Main Road, Telangana, India</p>
              <p className="tabular-nums">+91 9959030153</p>
              <p>info@lowkeycare.com</p>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#480612] group"
            >
              <span className="group-hover:underline underline-offset-4">Read Our Journal</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
