/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, MessageSquare, ShieldCheck, Heart, Sparkles, Filter, PlusCircle, Check, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Review, Product } from '../types';

interface ReviewsProps {
  reviews: Review[];
  products: Product[];
  onSubmitReview: (reviewData: Partial<Review>) => Promise<Review>;
}

export default function CustomerReviewsView({ reviews, products, onSubmitReview }: ReviewsProps) {
  // Filtering
  const [ratingFilter, setRatingFilter] = React.useState<number | null>(null);

  // Review Dialog State
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [newName, setNewName] = React.useState('');
  const [newRating, setNewRating] = React.useState(5);
  const [newProductId, setNewProductId] = React.useState('');
  const [newComment, setNewComment] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [successNote, setSuccessNote] = React.useState(false);

  // Filter reviews
  const filteredReviews = React.useMemo(() => {
    let result = reviews.filter((r) => r.isApproved);
    if (ratingFilter !== null) {
      result = result.filter((r) => r.rating === ratingFilter);
    }
    return result;
  }, [reviews, ratingFilter]);

  // Calculations
  const averageRating = React.useMemo(() => {
    if (reviews.length === 0) return '5.0';
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const handleReviewFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    setIsSubmitting(true);
    try {
      const payload: Partial<Review> = {
        customerName: newName,
        rating: Number(newRating),
        comment: newComment,
        productId: newProductId || 'CT-General',
        isApproved: true, // Auto approve in sandbox environment for instant feedback!
      };

      await onSubmitReview(payload);
      setSuccessNote(true);

      // Reset
      setNewName('');
      setNewRating(5);
      setNewProductId('');
      setNewComment('');

      setTimeout(() => {
        setIsModalOpen(false);
        setSuccessNote(false);
      }, 1500);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Reviews Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] font-bold tracking-widest uppercase text-amber-900 bg-[#F7D6E0] border border-pink-200 px-3.5 py-1 rounded-full">
            Love & Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
            Unboxing Smiles
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/80 max-w-lg mx-auto leading-relaxed">
            Every package is hand-stamped with care. See what our cozy community of collectors, teachers, and gift seekers say about their miniature Clay Tales!
          </p>
        </div>

        {/* Highlight Scorecard Banner */}
        <div className="bg-white rounded-3xl border border-amber-100 p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xs">
          {/* Average metrics */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="font-serif text-4xl sm:text-5xl font-black text-amber-950 flex items-center gap-1.5 shrink-0">
              {averageRating}
              <Star className="w-8 h-8 text-amber-500 fill-amber-500" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wider">Verified Artist Rating</h4>
              <p className="text-xs text-amber-800">Based on {reviews.length} handcrafted review journals</p>
            </div>
          </div>

          {/* Rating Filters */}
          <div className="flex flex-wrap gap-2 items-center text-xs font-bold text-amber-900">
            <span className="text-amber-700/60 font-semibold mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter by:
            </span>
            <button
              onClick={() => setRatingFilter(null)}
              className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                ratingFilter === null ? 'bg-amber-950 text-white border-amber-950' : 'bg-[#FFF8F2] border-amber-100 hover:bg-amber-50'
              }`}
            >
              All Stories
            </button>
            {[5, 4, 3].map((star) => (
              <button
                key={star}
                onClick={() => setRatingFilter(star)}
                className={`px-3 py-1.5 rounded-xl border flex items-center gap-1 transition-all cursor-pointer ${
                  ratingFilter === star ? 'bg-amber-950 text-white border-amber-950' : 'bg-[#FFF8F2] border-amber-100 hover:bg-amber-50'
                }`}
              >
                {star} Stars <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              </button>
            ))}
          </div>

          {/* Add Review Trigger */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-3 rounded-full bg-amber-900 hover:bg-amber-950 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" /> Share Your Story
          </button>
        </div>

        {/* Reviews Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => {
            const prod = products.find((p) => p.id === rev.productId);
            return (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-amber-100 p-5 shadow-3xs space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-xs text-amber-850 italic leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Footer details */}
                <div className="pt-3 border-t border-amber-50/50 flex justify-between items-center gap-3">
                  <div className="min-w-0">
                    <span className="font-bold text-amber-950 text-xs truncate block">{rev.customerName}</span>
                    <span className="text-[10px] text-amber-600 font-semibold uppercase tracking-wider flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-700" /> Verified collector
                    </span>
                  </div>

                  {/* Bought Keychain Label */}
                  {prod && (
                    <span className="text-[10px] bg-amber-50 text-amber-950 font-bold px-2 py-0.5 rounded-lg border border-amber-100 max-w-[120px] truncate">
                      {prod.title}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}

          {filteredReviews.length === 0 && (
            <div className="col-span-full text-center py-16 text-amber-600 font-medium">
              No testimonials fit this filter yet. Be the first to share your cute unboxing experience!
            </div>
          )}
        </div>
      </div>

      {/* --- WRITE A TESTIMONIAL MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <div onClick={() => setIsModalOpen(false)} className="fixed inset-0 bg-amber-950/40 backdrop-blur-xs cursor-pointer" />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl border border-amber-100 max-w-sm w-full p-6 sm:p-8 relative z-10 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-start border-b border-amber-50 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-pink-950 bg-[#F7D6E0] border border-pink-200 px-2 py-0.5 rounded-full">
                    Review Journal
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-amber-950 mt-1">Write Your Story</h4>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900"
                >
                  ✕
                </button>
              </div>

              {successNote ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs space-y-2 text-center py-6 animate-fade-in">
                  <Check className="w-10 h-10 bg-emerald-700 text-white rounded-full p-1.5 mx-auto" />
                  <h5 className="font-bold">Story Logged!</h5>
                  <p className="leading-relaxed">
                    Thank you! Your verified collector story is saved successfully.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReviewFormSubmit} className="space-y-4 text-xs text-amber-950">
                  <div className="space-y-1">
                    <label className="font-bold">Collector Name *</label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Sahil Sen"
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold">Rating Score</label>
                      <select
                        value={newRating}
                        onChange={(e) => setNewRating(Number(e.target.value))}
                        className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500 text-amber-950"
                      >
                        <option value="5">5 Stars ⭐⭐⭐⭐⭐</option>
                        <option value="4">4 Stars ⭐⭐⭐⭐</option>
                        <option value="3">3 Stars ⭐⭐⭐</option>
                        <option value="2">2 Stars ⭐⭐</option>
                        <option value="1">1 Star ⭐</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold">Keychain Bought</label>
                      <select
                        value={newProductId}
                        onChange={(e) => setNewProductId(e.target.value)}
                        className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500 text-amber-950"
                      >
                        <option value="">General (No Product)</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold">Write Your Review *</label>
                    <textarea
                      required
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Describe your cute unboxing experience, resin glaze finish, and package smell..."
                      rows={4}
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-amber-950 hover:bg-amber-900 text-white font-bold uppercase tracking-wider rounded-xl cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? 'Submitting Review...' : 'Publish Testimonial Log'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
