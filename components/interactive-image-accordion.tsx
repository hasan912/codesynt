"use client";

import React, { useState } from 'react';

// --- Data for the image accordion ---
const accordionItems = [
  {
    id: 1,
    title: 'Web Development',
    imageUrl: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Shopify Stores',
    imageUrl: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'WordPress Builds',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'E-Commerce Growth',
    imageUrl: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=2090&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Performance Support',
    imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop',
  },
];

type AccordionDataItem = {
  id: number;
  title: string;
  imageUrl: string;
};

type AccordionItemProps = {
  item: AccordionDataItem;
  isActive: boolean;
  onMouseEnter: () => void;
};

// --- Accordion Item Component ---
const AccordionItem = ({ item, isActive, onMouseEnter }: AccordionItemProps) => {
  return (
    <div
      className={`
        relative h-112.5 overflow-hidden rounded-2xl cursor-pointer
        transition-all duration-700 ease-in-out
        ${isActive ? 'w-100' : 'w-15'}
      `}
      onMouseEnter={onMouseEnter}
    >
      {/* Background Image */}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => {
          const image = e.currentTarget;
          image.onerror = null;
          image.src = 'https://placehold.co/400x450/2d3748/ffffff?text=Image+Error';
        }}
      />
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Caption Text */}
      <span
        className={`
          absolute text-white text-lg font-semibold whitespace-nowrap
          transition-all duration-300 ease-in-out
          ${
            isActive
              ? 'bottom-6 left-1/2 -translate-x-1/2 rotate-0' // Active state: horizontal, bottom-center
              // Inactive state: vertical, positioned at the bottom, for all screen sizes
              : 'w-auto text-left bottom-24 left-1/2 -translate-x-1/2 rotate-90'
          }
        `}
      >
        {item.title}
      </span>
    </div>
  );
};


// --- Main App Component ---
export function LandingAccordionItem() {
  const [activeIndex, setActiveIndex] = useState(4);

  const handleItemHover = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className="bg-background font-sans text-agencyText">
      <section className="container mx-auto px-4 py-14 md:py-24">
        <div className="mb-12 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-medium text-agencyText/70 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-linear-to-br from-agencySecondary/50 to-agencyPrimary/50" />
            Services in focus
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Every service is designed to help your business look sharper and sell better.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-agencyText/70 md:text-lg">
            Move through the stack we build most often: custom web development, Shopify storefronts, WordPress websites, and e-commerce improvements that improve speed, clarity, and conversion.
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-12 md:flex-row">
          
          {/* Left Side: Text Content */}
          <div className="w-full text-center md:w-1/2 md:text-left">
            <h3 className="text-4xl font-bold leading-tight tracking-tighter md:text-5xl text-agencyText">
              Built for businesses that need a reliable digital partner.
            </h3>
            <p className="mx-auto mt-6 max-w-xl text-lg text-agencyText/70 md:mx-0">
              We focus on clean layouts, fast performance, mobile-first structure, and content that gives visitors a clear reason to trust your brand.
            </p>
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-block rounded-lg bg-primary px-8 py-3 font-semibold text-background shadow-lg transition-colors duration-300 hover:bg-primary/90"
              >
                Start a Project
              </a>
            </div>
          </div>

          {/* Right Side: Image Accordion */}
          <div className="w-full md:w-1/2">
            <div className="flex flex-row items-center justify-center gap-4 overflow-x-auto p-4">
              {accordionItems.map((item, index) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  isActive={index === activeIndex}
                  onMouseEnter={() => handleItemHover(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
