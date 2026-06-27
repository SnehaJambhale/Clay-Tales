/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Eye, Heart, Sparkles, Scale, Info, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface PortfolioViewProps {
  products: Product[];
  setActiveTab: (tab: string) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
}

export default function PortfolioView({
  products,
  setActiveTab,
  wishlist,
  onToggleWishlist,
}: PortfolioViewProps) {
  const [selectedArtwork, setSelectedArtwork] = React.useState<Product | null>(null);

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Page Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-800 bg-[#CFE5D4] border border-emerald-200 px-3.5 py-1 rounded-full">
            Art Gallery & Studio
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
            Handcrafted Clay Portfolio
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/80 leading-relaxed">
            Every miniature creation at Clay Tales is individually sculpted, meticulously hand-painted under a magnifying lens, and cured under protective glossy UV resin glaze. See our art catalog details below.
          </p>
        </div>

        {/* Masonry-Style Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((art, index) => {
            const isWish = wishlist.includes(art.id);
            return (
              <motion.div
                key={art.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-3xl border border-amber-100 overflow-hidden shadow-xs hover:shadow-md transition-all group cursor-pointer"
                onClick={() => setSelectedArtwork(art)}
              >
                {/* Image Showcase */}
                <div className="relative aspect-[4/3] overflow-hidden bg-amber-50">
                  <img
                    src={art.images[0]}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Backdrop Overlay */}
                  <div className="absolute inset-0 bg-amber-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-white text-amber-950 text-xs font-bold flex items-center gap-1.5 shadow-md">
                      <Eye className="w-3.5 h-3.5 text-amber-900" />
                      View Art Specs
                    </span>
                  </div>

                  {/* Wishlist toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(art.id);
                    }}
                    className="absolute top-3 right-3 p-2.5 rounded-full bg-white/90 backdrop-blur-xs border border-amber-50 text-rose-500 shadow-xs hover:scale-110 transition-all cursor-pointer z-10"
                  >
                    <Heart className={`w-4 h-4 ${isWish ? 'fill-rose-500 stroke-rose-500' : 'stroke-amber-950'}`} />
                  </button>
                </div>

                {/* Content Details */}
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-serif text-base font-bold text-amber-950 line-clamp-1">
                      {art.title}
                    </h3>
                    <span className="text-xs font-bold text-amber-900 shrink-0 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-lg">
                      ₹{art.price}
                    </span>
                  </div>

                  <p className="text-xs text-amber-800/80 leading-relaxed line-clamp-2">
                    {art.description}
                  </p>

                  <div className="flex items-center gap-1.5 pt-2 border-t border-amber-50 text-[10px] font-bold text-amber-700 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-[#F7D6E0] fill-[#F7D6E0]" />
                    <span>UV Resin Gloss Glaze</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Order Callout */}
        <div className="p-8 rounded-3xl bg-[#F7D6E0]/40 border border-pink-200/50 flex flex-col md:flex-row justify-between items-center gap-6 mt-12">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="font-serif text-xl font-bold text-amber-950">
              Have a Custom Concept in Mind?
            </h4>
            <p className="text-xs sm:text-sm text-amber-900/80 max-w-xl leading-relaxed">
              As an Art Teacher and miniature clay artist, I love bringing your personal stories to life! Request cute animal keychains, custom pet replicas, initials, or name plaques.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('custom')}
            className="px-6 py-3 rounded-full bg-amber-900 hover:bg-amber-950 text-white font-bold text-sm shadow-md transition-all shrink-0 cursor-pointer"
          >
            Request Custom Creation
          </button>
        </div>
      </div>

      {/* --- DETAILED ARTWORK DIALOG --- */}
      <AnimatePresence>
        {selectedArtwork && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArtwork(null)}
              className="fixed inset-0 bg-amber-950/40 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl border border-amber-100 max-w-2xl w-full p-6 relative z-10 shadow-2xl space-y-6"
            >
              {/* Header */}
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-800 bg-[#CFE5D4] px-2.5 py-0.5 rounded-full border border-emerald-100">
                    {selectedArtwork.category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-950">
                    {selectedArtwork.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedArtwork(null)}
                  className="p-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* HD Image Zoom and Swap */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-amber-50 relative border border-amber-100">
                <img
                  src={selectedArtwork.images[0]}
                  alt={selectedArtwork.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Full Art Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-amber-900 leading-relaxed border-t border-amber-50 pt-5">
                {/* Description */}
                <div className="space-y-2.5">
                  <h4 className="font-bold text-amber-950 flex items-center gap-1.5 uppercase tracking-wider">
                    <Info className="w-4 h-4 text-amber-800" />
                    Artist Concept
                  </h4>
                  <p className="text-amber-800 leading-relaxed text-[11px]">
                    {selectedArtwork.description}
                  </p>
                </div>

                {/* Specs List */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-amber-950 flex items-center gap-1.5 uppercase tracking-wider">
                      <Layers className="w-4 h-4 text-amber-800" />
                      Clay Materials & Finish
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedArtwork.materials.map((m) => (
                        <span key={m} className="bg-amber-50 text-amber-950 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-amber-100">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="font-bold text-amber-950 flex items-center gap-1">
                        <Scale className="w-3.5 h-3.5 text-amber-800" /> Dimensions
                      </span>
                      <span className="text-[11px] text-amber-800">{selectedArtwork.size}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="font-bold text-[#F7D6E0] text-amber-950 flex items-center gap-1">
                        ✨ Status
                      </span>
                      <span className="text-[11px] text-emerald-800 font-bold">
                        {selectedArtwork.availability ? 'Available for Customization' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex gap-4 pt-4 border-t border-amber-50 justify-end">
                <button
                  onClick={() => {
                    setSelectedArtwork(null);
                    setActiveTab('shop');
                  }}
                  className="px-5 py-2.5 rounded-full border border-amber-200 text-amber-950 font-bold text-xs hover:bg-[#FFF8F2] cursor-pointer"
                >
                  Shop Collection
                </button>
                <button
                  onClick={() => {
                    setSelectedArtwork(null);
                    setActiveTab('custom');
                  }}
                  className="px-5 py-2.5 rounded-full bg-amber-900 text-white font-bold text-xs hover:bg-amber-950 cursor-pointer"
                >
                  Order Similar Concept
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
