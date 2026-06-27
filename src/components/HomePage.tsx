/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Sparkles, Heart, ChevronRight, Star, ShoppingBag, Eye, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface HomePageProps {
  products: Product[];
  setActiveTab: (tab: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  onViewProductDetail: (product: Product) => void;
}

export default function HomePage({
  products,
  setActiveTab,
  setSearchQuery,
  setSelectedCategory,
  onViewProductDetail,
}: HomePageProps) {
  const [searchInput, setSearchInput] = React.useState('');

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setSearchQuery(searchInput);
    setSelectedCategory('All');
    setActiveTab('shop');
  };

  const handleCategoryJump = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setActiveTab('shop');
  };

  // Pre-configured generated categories matching seed images
  const highlightedCategories = [
    {
      title: 'Chubby Animals',
      desc: 'Super cute pigs, pandas, and ducks handcrafted with soft cheeks.',
      image: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=400&q=80',
      categoryKey: 'Cute Animals',
    },
    {
      title: 'Miniature Foods',
      desc: 'Tiny hamburgers, glazed donuts, and bento rolls.',
      image: 'https://images.unsplash.com/photo-1558961309-dbdf717a13d7?auto=format&fit=crop&w=400&q=80',
      categoryKey: 'Food Miniatures',
    },
    {
      title: 'Personalized Charms',
      desc: 'Custom-carved letters and floral initial name plates.',
      image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=400&q=80',
      categoryKey: 'Personalized Name Keychains',
    },
  ];

  // Best Sellers (Filter top-priced or specific items)
  const bestSellers = products.slice(0, 3);

  return (
    <div className="bg-[#FFF8F2] min-h-screen space-y-16 pb-16">
      
      {/* 1. HERO SHOWCASE PANEL */}
      <div className="relative bg-white border-b border-[#5D4037]/10 overflow-hidden py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        {/* Decorative ambient blobs */}
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#F7D6E0]/20 rounded-full filter blur-2xl pointer-events-none" />
        <div className="absolute bottom-5 left-5 w-60 h-60 bg-[#CFE5D4]/20 rounded-full filter blur-2xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <span className="text-[10px] uppercase font-bold tracking-[0.35em] text-[#F27D26] bg-[#F7D6E0]/25 px-4 py-2 rounded-full border border-[#F7D6E0]/50">
            Sculpted by Hand
          </span>

          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-7xl font-light text-[#5D4037] tracking-tight leading-[0.95]">
              Handmade Clay Art Crafted <br />
              <span className="italic text-[#5D4037]/75 font-normal">with Love.</span>
            </h1>
            <p className="font-serif text-base sm:text-lg text-[#5D4037]/80 italic">
              "Every Creation Tells a Story."
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#5D4037]/90 max-w-xl mx-auto leading-relaxed">
            Discover beautiful hand-sculpted polymer clay figurines and personalized gifts designed by a professional Art Teacher. Every piece is sculpted, hand-painted, and finished with a glossy UV resin shine.
          </p>

          {/* Interactive Search Bar */}
          <form onSubmit={handleHeroSearchSubmit} className="max-w-md mx-auto flex gap-2">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-[#5D4037]/50" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search: 'piglet', 'donut', 'couple'..."
                className="w-full bg-[#FFF8F2] border border-[#5D4037]/20 rounded-full pl-11 pr-4 py-3 text-xs text-[#5D4037] focus:outline-none focus:ring-1 focus:ring-[#5D4037] placeholder-[#5D4037]/40"
              />
            </div>
            <button
              type="submit"
              className="bg-[#5D4037] hover:bg-[#5D4037]/90 text-[#FFF8F2] font-bold text-[10px] uppercase tracking-[0.2em] px-6 py-3.5 rounded-full cursor-pointer transition-colors"
            >
              Search
            </button>
          </form>

          {/* Quick CTAs */}
          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <button
              onClick={() => handleCategoryJump('All')}
              className="px-8 py-4 bg-[#5D4037] hover:bg-[#CFE5D4] hover:text-[#5D4037] text-[#FFF8F2] font-bold text-[10px] uppercase tracking-[0.2em] rounded-full transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              Shop Collection
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className="px-8 py-4 bg-white hover:bg-[#5D4037]/5 text-[#5D4037] font-bold text-[10px] uppercase tracking-[0.2em] rounded-full border border-[#5D4037]/20 transition-all cursor-pointer flex items-center gap-1.5"
            >
              Request Custom Design
              <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
            </button>
          </div>

          {/* Fine Editorial Stats */}
          <div className="pt-8 grid grid-cols-2 gap-8 max-w-sm mx-auto">
            <div className="border-l border-[#5D4037]/20 pl-6 text-left">
              <p className="text-3xl font-serif font-light text-[#5D4037]">1.2k+</p>
              <p className="text-[9px] uppercase tracking-[0.15em] font-semibold text-[#5D4037]/60">Custom Commissions</p>
            </div>
            <div className="border-l border-[#5D4037]/20 pl-6 text-left">
              <p className="text-3xl font-serif font-light text-[#5D4037]">4.9/5</p>
              <p className="text-[9px] uppercase tracking-[0.15em] font-semibold text-[#5D4037]/60">Collector Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. CATEGORY COLLECTIONS BENTO */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-1.5">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#F27D26]">Curated Series</span>
          <h2 className="font-serif text-3xl font-light text-[#5D4037]">Shop by <span className="italic text-[#5D4037]/75">Studio Collections</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlightedCategories.map((col, idx) => {
            const backgroundColors = [
              'bg-[#CFE5D4]/45 border-[#CFE5D4]/60',
              'bg-[#F7D6E0]/45 border-[#F7D6E0]/60',
              'bg-[#DDD6FE]/45 border-[#DDD6FE]/60'
            ];
            const currentBg = backgroundColors[idx % backgroundColors.length];

            return (
              <div
                key={idx}
                onClick={() => handleCategoryJump(col.categoryKey)}
                className={`${currentBg} rounded-[40px] border p-5 shadow-3xs hover:shadow-md transition-all group cursor-pointer flex flex-col justify-between h-[390px]`}
              >
                <div className="space-y-4">
                  {/* Category Cover */}
                  <div className="aspect-[4/3] rounded-[30px] overflow-hidden bg-white/50 relative border border-[#5D4037]/5">
                    <img
                      src={col.image}
                      alt={col.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                    />
                    {/* Elegant overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#5D4037]/20 to-transparent" />
                  </div>

                  <div className="space-y-1.5 px-1">
                    <p className="text-[9px] uppercase tracking-[0.25em] text-[#5D4037]/60 font-bold">Series</p>
                    <h3 className="font-serif text-lg font-bold text-[#5D4037] flex items-center gap-1">
                      <span className="group-hover:italic transition-all">{col.title}</span>
                      <ChevronRight className="w-4 h-4 text-[#5D4037]/40 group-hover:translate-x-1 transition-transform" />
                    </h3>
                    <p className="text-[11px] text-[#5D4037]/80 leading-relaxed font-light">
                      {col.desc}
                    </p>
                  </div>
                </div>

                {/* Browse label footer */}
                <div className="pt-3 border-t border-[#5D4037]/10 text-[10px] uppercase font-bold text-[#5D4037]/70 tracking-[0.2em] flex items-center justify-between px-1">
                  <span>Explore Series</span>
                  <span className="text-[#F27D26] font-black group-hover:scale-110 transition-transform">✨</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. BEST SELLERS SELECTION */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 border-b border-[#5D4037]/10 pb-4">
          <div className="space-y-1 text-left">
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#F27D26]">Top-Voted Crafts</span>
            <h2 className="font-serif text-3xl font-light text-[#5D4037]">Studio <span className="italic text-[#5D4037]/75">Best Sellers</span></h2>
          </div>
          <button
            onClick={() => handleCategoryJump('All')}
            className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#5D4037] hover:underline flex items-center gap-1"
          >
            See All Creations <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[32px] border border-[#5D4037]/10 overflow-hidden shadow-3xs hover:shadow-xs transition-all flex flex-col justify-between"
            >
              {/* Product Cover image */}
              <div className="relative aspect-[4/3] bg-[#FFF8F2] overflow-hidden">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#5D4037] bg-[#CFE5D4] rounded-full border border-[#5D4037]/10 flex items-center gap-1.5">
                  <Star className="w-3 h-3 fill-[#5D4037]/70 text-[#5D4037]/70" /> Best Seller
                </span>
              </div>

              {/* Specifications */}
              <div className="p-5 space-y-3 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#5D4037] line-clamp-1">
                      {item.title}
                    </h3>
                    <span className="text-xs font-serif font-black text-[#5D4037]">₹{item.price}</span>
                  </div>
                  <p className="text-[11px] text-[#5D4037]/80 font-light leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#5D4037]/10 flex gap-2 justify-end">
                  <button
                    onClick={() => onViewProductDetail(item)}
                    className="p-2 px-3 rounded-xl border border-[#5D4037]/25 text-[#5D4037] hover:bg-[#5D4037]/5 cursor-pointer flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.15em]"
                    title="View art spec sheets"
                  >
                    <Eye className="w-3.5 h-3.5" /> Details
                  </button>
                  <button
                    onClick={() => onViewProductDetail(item)}
                    className="px-4 py-2 bg-[#5D4037] hover:bg-[#5D4037]/90 text-[#FFF8F2] rounded-xl cursor-pointer flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Quick Shop
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. ART TEACHER STUDIO STORY TEASER */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-[40px] bg-[#CFE5D4]/45 border border-[#CFE5D4]/60 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-3 text-center md:text-left">
            <span className="text-[9px] uppercase font-bold tracking-[0.3em] text-[#5D4037] bg-white/70 px-3.5 py-1.5 rounded-full border border-[#5D4037]/10">
              Cozy Crafting
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#5D4037] leading-snug">
              Hand-painted, Glossy Cured, <br />
              <span className="italic text-[#5D4037]/75 font-normal">Stamped with Love.</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#5D4037]/90 font-light leading-relaxed max-w-xl">
              As an Art Teacher in Pune, I sculpt every single item manually from non-toxic polymer clay. Each piece goes through high-temperature oven baking, acrylic color painting, and gets cured under a glass-gloss UV resin shield. Meet the sculptor and learn the process!
            </p>
          </div>
          <button
            onClick={() => setActiveTab('about')}
            className="px-8 py-4 rounded-full bg-[#5D4037] hover:bg-[#5D4037]/90 text-[#FFF8F2] font-bold text-xs uppercase tracking-[0.2em] shadow-xs shrink-0 cursor-pointer transition-colors"
          >
            Our Story
          </button>
        </div>
      </div>
    </div>
  );
}
