/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Star, ShoppingBag, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
}

export default function ProductCard({
  product,
  onSelectProduct,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}: ProductCardProps) {
  // Pastel backgrounds per category for elegant, curated editorial cards!
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Cute Animals':
        return 'bg-[#CFE5D4]/45 text-[#5D4037] border-[#CFE5D4]/80';
      case 'Food Miniatures':
        return 'bg-[#FFF8F2] text-[#5D4037] border-[#5D4037]/15';
      case 'Cartoon Characters':
        return 'bg-[#DDD6FE]/45 text-[#5D4037] border-[#DDD6FE]/80';
      case 'Personalized Name Keychains':
      case 'Couple Keychains':
        return 'bg-[#F7D6E0]/45 text-[#5D4037] border-[#F7D6E0]/80';
      default:
        return 'bg-[#FFF8F2] text-[#5D4037] border-[#5D4037]/15';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-[32px] border border-[#5D4037]/10 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col h-full group"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-[#FFF8F2]/50">
        <img
          src={product.images[0]}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isBestSeller && (
            <span className="bg-[#F7D6E0] border border-[#5D4037]/10 text-[#5D4037] text-[9px] font-bold px-2.5 py-0.5 rounded-full shadow-3xs uppercase tracking-[0.15em]">
              Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-[#CFE5D4] border border-[#5D4037]/10 text-[#5D4037] text-[9px] font-bold px-2.5 py-0.5 rounded-full shadow-3xs uppercase tracking-[0.15em]">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 p-2.5 rounded-full bg-white/80 backdrop-blur-xs border border-[#5D4037]/10 hover:bg-white text-rose-500 shadow-3xs hover:scale-110 transition-all cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-all ${isWishlisted ? 'fill-rose-500 stroke-rose-500 scale-110' : 'stroke-[#5D4037]'}`}
          />
        </button>

        {/* Hover Action overlay */}
        <div className="absolute inset-0 bg-[#5D4037]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onSelectProduct(product)}
            className="p-3 rounded-full bg-[#FFF8F2] text-[#5D4037] hover:bg-white shadow-md transition-transform scale-90 group-hover:scale-100 cursor-pointer duration-300"
            title="View Details"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="p-3 rounded-full bg-[#5D4037] text-[#FFF8F2] hover:bg-[#5D4037]/95 shadow-md transition-transform scale-90 group-hover:scale-100 cursor-pointer duration-300"
            title="Add to Cart"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div className="space-y-1.5">
          {/* Category */}
          <span
            className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getCategoryColor(
              product.category
            )}`}
          >
            {product.category}
          </span>

          {/* Title */}
          <h4
            onClick={() => onSelectProduct(product)}
            className="font-serif text-base font-bold text-[#5D4037] group-hover:text-[#5D4037]/80 transition-colors cursor-pointer line-clamp-1"
          >
            {product.title}
          </h4>

          {/* Rating */}
          <div className="flex items-center gap-1.5 text-xs text-[#5D4037]/70">
            <div className="flex items-center text-[#F27D26]">
              <Star className="w-3.5 h-3.5 fill-[#F27D26]" />
            </div>
            <span className="font-bold text-[#5D4037]">{product.rating.toFixed(1)}</span>
            <span className="text-[10px] text-[#5D4037]/60">• Resin Coated</span>
          </div>

          <p className="text-xs text-[#5D4037]/80 font-light line-clamp-2 leading-relaxed pt-1">
            {product.description}
          </p>
        </div>

        {/* Pricing and Actions */}
        <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#5D4037]/10">
          <div className="flex flex-col">
            <span className="text-[9px] text-[#5D4037]/60 uppercase tracking-[0.15em] leading-none">Price</span>
            <span className="font-serif text-lg font-black text-[#5D4037] mt-0.5">
              ₹{product.price}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="px-4 py-2 rounded-full bg-[#FFF8F2] border border-[#5D4037]/25 hover:bg-[#5D4037] hover:text-white hover:border-[#5D4037] text-[#5D4037] text-[10px] font-bold uppercase tracking-[0.15em] transition-all duration-300 flex items-center gap-1 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}
