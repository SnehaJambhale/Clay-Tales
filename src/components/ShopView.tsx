/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, SlidersHorizontal, Star, Package, Sparkles, Clock, X, Heart, Shield, HelpCircle, RefreshCcw, Check, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, OrderItem } from '../types';
import ProductCard from './ProductCard';

interface ShopViewProps {
  products: Product[];
  cart: OrderItem[];
  onAddToCart: (product: Product, quantity?: number, giftWrap?: boolean, wrapMessage?: string) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  selectedCategory?: string;
  setSelectedCategory?: (c: string) => void;
}

export default function ShopView({
  products,
  cart,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  searchQuery: externalSearchQuery = '',
  setSearchQuery: externalSetSearchQuery,
  selectedCategory: externalSelectedCategory = 'All',
  setSelectedCategory: externalSetSelectedCategory,
}: ShopViewProps) {
  const [searchQuery, setSearchQuery] = React.useState(externalSearchQuery);
  const [selectedCategory, setSelectedCategory] = React.useState(externalSelectedCategory);

  React.useEffect(() => {
    if (externalSearchQuery !== undefined) {
      setSearchQuery(externalSearchQuery);
    }
  }, [externalSearchQuery]);

  React.useEffect(() => {
    if (externalSelectedCategory !== undefined) {
      setSelectedCategory(externalSelectedCategory);
    }
  }, [externalSelectedCategory]);
  const [priceRange, setPriceRange] = React.useState(1000); // Max budget
  const [onlyBestSellers, setOnlyBestSellers] = React.useState(false);
  const [onlyNewArrivals, setOnlyNewArrivals] = React.useState(false);
  const [sortBy, setSortBy] = React.useState('featured');

  // Detailed Modal State
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
  const [modalImageIndex, setModalImageIndex] = React.useState(0);
  const [orderQuantity, setOrderQuantity] = React.useState(1);
  const [isGiftWrap, setIsGiftWrap] = React.useState(false);
  const [giftMessage, setGiftMessage] = React.useState('');

  // Gemini story generator state
  const [clayStory, setClayStory] = React.useState('');
  const [isGeneratingStory, setIsGeneratingStory] = React.useState(false);

  // Success Feedback state
  const [addedSuccess, setAddedSuccess] = React.useState(false);

  // Categories
  const categories = [
    'All',
    'Cute Animals',
    'Food Miniatures',
    'Cartoon Characters',
    'Personalized Name Keychains',
    'Couple Keychains',
    'Custom Gifts',
    'Festival Collection',
  ];

  // Filter & Sort Logic
  const filteredProducts = React.useMemo(() => {
    let result = [...products];

    // Search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.materials.some((m) => m.toLowerCase().includes(query))
      );
    }

    // Category
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price
    result = result.filter((p) => p.price <= priceRange);

    // Badges
    if (onlyBestSellers) {
      result = result.filter((p) => p.isBestSeller);
    }
    if (onlyNewArrivals) {
      result = result.filter((p) => p.isNewArrival);
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchQuery, selectedCategory, priceRange, onlyBestSellers, onlyNewArrivals, sortBy]);

  // Generate Clay Tales Backstory using server Gemini integration
  const handleGenerateStory = async (product: Product) => {
    setIsGeneratingStory(true);
    setClayStory('');
    try {
      const response = await fetch('/api/gemini/clay-story', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productTitle: product.title,
          category: product.category,
        }),
      });
      const data = await response.json();
      setClayStory(data.story);
    } catch (error) {
      console.error('Error generating clay story:', error);
      setClayStory('Failed to connect to the magical storytelling oven. Please try again!');
    } finally {
      setIsGeneratingStory(false);
    }
  };

  const handleOpenProductModal = (product: Product) => {
    setSelectedProduct(product);
    setModalImageIndex(0);
    setOrderQuantity(1);
    setIsGiftWrap(false);
    setGiftMessage('');
    setClayStory('');
  };

  const handleModalAddToCart = () => {
    if (!selectedProduct) return;
    onAddToCart(selectedProduct, orderQuantity, isGiftWrap, isGiftWrap ? giftMessage : undefined);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      setSelectedProduct(null);
    }, 1500);
  };

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
            The Handmade Clay Shop
          </h2>
          <p className="text-sm sm:text-base text-amber-900/80 max-w-xl mx-auto">
            Discover precious miniature artworks. Hand-sculpted in premium polymer clay, hand-painted, baked with care, and hardened with high-gloss UV resin.
          </p>
        </div>

        {/* Filter Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="bg-white rounded-3xl border border-amber-100/60 p-6 shadow-xs space-y-6 h-fit">
            <div className="flex items-center justify-between border-b border-amber-50 pb-4">
              <span className="font-serif text-lg font-bold text-amber-950 flex items-center gap-2">
                <SlidersHorizontal className="w-4.5 h-4.5 text-amber-800" />
                Filter Collections
              </span>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setPriceRange(1000);
                  setOnlyBestSellers(false);
                  setOnlyNewArrivals(false);
                  setSortBy('featured');
                }}
                className="text-xs font-semibold text-amber-700 hover:text-amber-950 transition-colors cursor-pointer"
              >
                Reset All
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-amber-700/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search keychains, items..."
                className="w-full bg-[#FFF8F2] border border-amber-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-amber-950 placeholder-amber-700/50 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            {/* Category selection */}
            <div className="space-y-2.5">
              <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900">Categories</h5>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#F7D6E0] text-amber-950 border-l-4 border-pink-500'
                        : 'text-amber-850 hover:bg-[#FFF8F2] hover:text-amber-950'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="text-[10px] text-amber-600 font-normal">
                      ({cat === 'All' ? products.length : products.filter((p) => p.category === cat).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-3 pt-4 border-t border-amber-50">
              <div className="flex justify-between items-center text-xs font-bold text-amber-900">
                <span className="uppercase tracking-wider">Max Price</span>
                <span className="font-serif text-sm">₹{priceRange}</span>
              </div>
              <input
                type="range"
                min="200"
                max="1000"
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-1.5 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-900"
              />
              <div className="flex justify-between text-[10px] text-amber-600">
                <span>₹200</span>
                <span>₹1000</span>
              </div>
            </div>

            {/* Tags checkboxes */}
            <div className="space-y-3 pt-4 border-t border-amber-50">
              <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900">Filter Tags</h5>
              <div className="flex flex-col gap-2 text-xs font-medium text-amber-900">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyBestSellers}
                    onChange={(e) => setOnlyBestSellers(e.target.checked)}
                    className="rounded-md border-amber-300 text-pink-600 focus:ring-pink-500 w-4 h-4"
                  />
                  <span>⭐ Best Sellers</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyNewArrivals}
                    onChange={(e) => setOnlyNewArrivals(e.target.checked)}
                    className="rounded-md border-amber-300 text-[#CFE5D4] focus:ring-emerald-500 w-4 h-4"
                  />
                  <span>🆕 New Arrivals</span>
                </label>
              </div>
            </div>
          </div>

          {/* Shop Results */}
          <div className="lg:col-span-3 space-y-6">
            {/* Sort options bar */}
            <div className="bg-white rounded-2xl border border-amber-100/60 p-4 shadow-2xs flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-xs font-medium text-amber-900">
                Showing <strong className="text-amber-950">{filteredProducts.length}</strong> unique clay creations
              </span>

              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-amber-800">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#FFF8F2] border border-amber-200 rounded-xl px-3 py-1.5 text-xs text-amber-950 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
                >
                  <option value="featured">Best Match</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onSelectProduct={handleOpenProductModal}
                    onAddToCart={(prod) => onAddToCart(prod, 1, false)}
                    isWishlisted={wishlist.includes(p.id)}
                    onToggleWishlist={onToggleWishlist}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-amber-100/60 p-12 text-center max-w-md mx-auto space-y-4">
                <Package className="w-12 h-12 text-amber-300 mx-auto" />
                <h4 className="font-serif text-lg font-bold text-amber-950">No Creations Found</h4>
                <p className="text-xs text-amber-800 leading-relaxed">
                  We don't have matching items currently in stock, but as an Art Teacher, we can handcraft anything! Head to <strong>Custom Orders</strong> to submit your custom design proposal.
                </p>
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="px-4 py-2 rounded-xl bg-amber-900 text-white font-bold text-xs"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- PRODUCT DETAILS DIALOG --- */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-amber-950/40 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl border border-amber-100 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 z-20 cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              {/* Left Side: Images & Gallery */}
              <div className="w-full md:w-1/2 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-amber-50">
                <div className="space-y-4">
                  {/* Main Display image */}
                  <div className="aspect-square rounded-2xl bg-amber-50/50 overflow-hidden relative border border-amber-100">
                    <img
                      src={selectedProduct.images[modalImageIndex]}
                      alt={selectedProduct.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Thumbnail Selector */}
                  {selectedProduct.images.length > 1 && (
                    <div className="flex gap-2.5">
                      {selectedProduct.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setModalImageIndex(idx)}
                          className={`w-14 h-14 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                            modalImageIndex === idx ? 'border-amber-900 scale-105' : 'border-transparent opacity-70'
                          }`}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* --- SPECIAL FEATURE: COZY STORY GENERATOR --- */}
                <div className="mt-6 p-4 rounded-2xl bg-[#FFF8F2] border border-amber-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-pink-500 animate-spin" />
                      Every Creation Tells a Story
                    </span>
                    <button
                      onClick={() => handleGenerateStory(selectedProduct)}
                      disabled={isGeneratingStory}
                      className="px-3 py-1 rounded-full bg-amber-900 hover:bg-amber-950 text-white text-[10px] font-bold transition-all disabled:opacity-50 flex items-center gap-1 cursor-pointer"
                    >
                      {isGeneratingStory ? 'Caking Story...' : 'Reveal Clay Tale Story'}
                    </button>
                  </div>

                  {isGeneratingStory && (
                    <div className="space-y-2 py-2">
                      <div className="h-3.5 bg-amber-100 rounded-full animate-pulse w-full"></div>
                      <div className="h-3.5 bg-amber-100 rounded-full animate-pulse w-5/6"></div>
                      <div className="h-3.5 bg-amber-100 rounded-full animate-pulse w-4/5"></div>
                    </div>
                  )}

                  {clayStory && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs text-amber-900 leading-relaxed italic bg-white/70 p-3 rounded-xl border border-pink-100/50"
                    >
                      "{clayStory}"
                    </motion.p>
                  )}
                </div>
              </div>

              {/* Right Side: Product Details & Cart Actions */}
              <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Category & Ratings */}
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      {selectedProduct.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-950">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>{selectedProduct.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-bold text-amber-950">
                      {selectedProduct.title}
                    </h3>
                    <div className="text-2xl font-serif font-extrabold text-amber-950">
                      ₹{selectedProduct.price}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-amber-900 leading-relaxed border-b border-amber-50 pb-3">
                    {selectedProduct.description}
                  </p>

                  {/* Detail Specs */}
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="flex items-start gap-1.5 text-amber-900">
                      <Clock className="w-4 h-4 shrink-0 text-amber-700" />
                      <div>
                        <div className="font-bold">Processing Time</div>
                        <div className="text-amber-800/80 text-[11px]">{selectedProduct.processingTime}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 text-amber-900">
                      <Clock className="w-4 h-4 shrink-0 text-amber-700" />
                      <div>
                        <div className="font-bold">Dimensions/Size</div>
                        <div className="text-amber-800/80 text-[11px]">{selectedProduct.size}</div>
                      </div>
                    </div>
                  </div>

                  {/* Materials Tags */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-amber-950">Ingredients & Materials</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProduct.materials.map((m) => (
                        <span key={m} className="bg-amber-50 text-amber-900 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-amber-100">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Custom Gift Wrapping Option */}
                  <div className="p-4 rounded-2xl bg-[#FFF8F2] border border-amber-100 space-y-3.5">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isGiftWrap}
                        onChange={(e) => setIsGiftWrap(e.target.checked)}
                        className="rounded-md border-amber-300 text-pink-600 focus:ring-pink-500 w-4 h-4"
                      />
                      <span className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                        🎁 Add Gift Wrapping (+ ₹30)
                      </span>
                    </label>

                    {isGiftWrap && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-1.5"
                      >
                        <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest">
                          Gift Message (optional)
                        </span>
                        <textarea
                          value={giftMessage}
                          onChange={(e) => setGiftMessage(e.target.value)}
                          placeholder="Write a sweet message to print on our hand-stamped card..."
                          rows={2}
                          className="w-full bg-white border border-amber-200 rounded-xl p-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Purchase Controls */}
                <div className="space-y-4 pt-6 border-t border-amber-50 mt-6">
                  <div className="flex items-center justify-between">
                    {/* Quantity counter */}
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-amber-900 mr-2.5">Qty:</span>
                      <button
                        onClick={() => setOrderQuantity(Math.max(1, orderQuantity - 1))}
                        className="w-8 h-8 rounded-full bg-amber-50 border border-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-bold text-amber-950 text-sm">
                        {orderQuantity}
                      </span>
                      <button
                        onClick={() => setOrderQuantity(Math.min(selectedProduct.stock, orderQuantity + 1))}
                        className="w-8 h-8 rounded-full bg-amber-50 border border-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs"
                      >
                        +
                      </button>
                    </div>

                    {/* Stock Status */}
                    <span className="text-xs font-bold text-emerald-800">
                      ✓ {selectedProduct.stock} items left in stock
                    </span>
                  </div>

                  {addedSuccess ? (
                    <button className="w-full py-3.5 rounded-full bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2">
                      <Check className="w-5 h-5 animate-bounce" />
                      Added to Bag Successfully!
                    </button>
                  ) : (
                    <button
                      onClick={handleModalAddToCart}
                      className="w-full py-3.5 rounded-full bg-amber-900 hover:bg-amber-950 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-4.5 h-4.5" />
                      Add to Shopping Bag (₹{(selectedProduct.price * orderQuantity) + (isGiftWrap ? 30 : 0)})
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
