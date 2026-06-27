/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Package, Search, Calendar, MapPin, Sparkles, Check, Clock, User, Gift, Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order, OrderStatus } from '../types';

interface OrderTrackerProps {
  onSearchOrder: (orderId: string) => Promise<Order | null>;
}

export default function OrderTrackerView({ onSearchOrder }: OrderTrackerProps) {
  const [orderIdInput, setOrderIdInput] = React.useState('');
  const [trackedOrder, setTrackedOrder] = React.useState<Order | null>(null);
  const [isSearching, setIsSearching] = React.useState(false);
  const [searchError, setSearchError] = React.useState('');

  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderIdInput.trim()) return;

    setIsSearching(true);
    setSearchError('');
    setTrackedOrder(null);

    try {
      const order = await onSearchOrder(orderIdInput.trim());
      if (order) {
        setTrackedOrder(order);
      } else {
        setSearchError('We could not find an order with that tracking number. Please check the spelling (e.g., CT-9821) and try again.');
      }
    } catch (err) {
      console.error(err);
      setSearchError('Error contacting tracking system. Please try again later.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleAutoFill = () => {
    setOrderIdInput('CT-9821');
  };

  // Status Milestones definitions
  const milestones: { status: OrderStatus; label: string; details: string }[] = [
    { status: 'Order Received', label: 'Order Confirmed', details: 'Payment received. Materials review started.' },
    { status: 'Designing', label: 'Designing Colorways', details: 'Formulating pastel pigmentation coordinates.' },
    { status: 'Sculpting', label: 'Clay Sculpting', details: 'Clay is heated, hand-sculpted, and baked.' },
    { status: 'Painting', label: 'Miniature Painting', details: 'Under magnification, cute details are hand-painted.' },
    { status: 'UV Resin Coating', label: 'UV Resin Coating', details: 'Coated with liquid resin and cured for glass shine.' },
    { status: 'Quality Check', label: 'Quality Check', details: 'Eyelet hook strength and drop tests completed.' },
    { status: 'Packing', label: 'Gift Packing', details: 'Kraft boxes stamped, enclosed care card added.' },
    { status: 'Shipped', label: 'Dispatched via Courier', details: 'Express tracking credentials generated.' },
    { status: 'Delivered', label: 'Memories Delivered', details: 'Handcrafted joy unlocked at your doorstep!' },
  ];

  // Helper to determine active index
  const getActiveIndex = (status: OrderStatus) => {
    return milestones.findIndex((m) => m.status === status);
  };

  const activeIndex = trackedOrder ? getActiveIndex(trackedOrder.status) : -1;

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Tracker header */}
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
            Track Crafting Progress
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/80 max-w-lg mx-auto leading-relaxed">
            Every keychain or gift at Clay Tales goes through 9 detailed hand-crafting steps. Enter your Order ID below to view its real-time sculpting status!
          </p>
        </div>

        {/* Enter ID Card */}
        <div className="bg-white rounded-3xl border border-amber-100 p-6 sm:p-8 shadow-sm space-y-5">
          <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-amber-700/60" />
              <input
                type="text"
                required
                value={orderIdInput}
                onChange={(e) => setOrderIdInput(e.target.value)}
                placeholder="Enter Order ID (e.g. CT-9821, CT-7104)"
                className="w-full bg-[#FFF8F2] border border-amber-200 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-amber-950 placeholder-amber-700/50 uppercase font-serif focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="bg-amber-950 hover:bg-amber-900 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-50"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Locating...
                </>
              ) : (
                'Track Order'
              )}
            </button>
          </form>

          {/* Test Sandbox Auto-fill Helper */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-800">
            <span>Don't have an order?</span>
            <button
              type="button"
              onClick={handleAutoFill}
              className="px-3 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 font-bold transition-all cursor-pointer"
            >
              Click here to auto-fill "CT-9821"
            </button>
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {searchError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-950 flex items-start gap-2.5 text-xs leading-relaxed"
              >
                <AlertCircle className="w-4.5 h-4.5 text-red-700 shrink-0 mt-0.5" />
                <p>{searchError}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* PROGRESS DISPLAY */}
        <AnimatePresence>
          {trackedOrder && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {/* Left Column: Vertical timeline milestones */}
              <div className="md:col-span-2 bg-white rounded-3xl border border-amber-100 p-6 sm:p-8 shadow-sm space-y-6">
                <h3 className="font-serif text-lg font-bold text-amber-950 border-b border-amber-50 pb-4">
                  Milestone Progress Timeline
                </h3>

                {/* Milestones list */}
                <div className="relative pl-6 border-l-2 border-amber-100 space-y-6">
                  {milestones.map((m, idx) => {
                    const isCompleted = idx < activeIndex;
                    const isActive = idx === activeIndex;
                    const isFuture = idx > activeIndex;

                    // Get status log date if completed
                    const log = trackedOrder.trackingUpdates.find((tu) => tu.status === m.status);

                    return (
                      <div key={m.status} className="relative">
                        {/* Bullet Icon */}
                        <div
                          className={`absolute -left-[35px] top-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                            isCompleted
                              ? 'bg-emerald-600 border-emerald-600 text-white scale-100'
                              : isActive
                                ? 'bg-amber-900 border-amber-900 text-[#FFF8F2] scale-110 shadow-xs'
                                : 'bg-[#FFF8F2] border-amber-200 text-amber-400 scale-90'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                          ) : isActive ? (
                            <Clock className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <span className="text-[9px] font-bold">{idx + 1}</span>
                          )}
                        </div>

                        {/* Text */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-xs font-bold leading-none ${
                                isActive ? 'text-amber-950 text-sm font-black underline decoration-pink-300 decoration-2' : isCompleted ? 'text-emerald-900 font-bold' : 'text-amber-700/60'
                              }`}
                            >
                              {m.label}
                            </span>
                            {log && (
                              <span className="text-[10px] text-amber-500 font-semibold">{log.date}</span>
                            )}
                          </div>
                          <p className={`text-[11px] leading-relaxed ${isActive ? 'text-amber-900 font-medium' : 'text-amber-800/70'}`}>
                            {log ? log.description : m.details}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Order specifications */}
              <div className="space-y-6">
                {/* Specs block */}
                <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm space-y-5">
                  <div className="border-b border-amber-50 pb-3">
                    <span className="text-[10px] text-amber-600 uppercase tracking-widest font-bold">Tracked Reference</span>
                    <h4 className="font-serif text-base font-black text-amber-950">{trackedOrder.id}</h4>
                  </div>

                  {/* Items list */}
                  <div className="space-y-3.5">
                    <h5 className="text-xs font-bold text-amber-950 uppercase tracking-wider">Ordered items</h5>
                    <div className="space-y-2.5">
                      {trackedOrder.items.map((item, idx) => (
                        <div key={idx} className="flex gap-3 items-center">
                          <img
                            src={item.image}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-lg object-cover border border-amber-100 shrink-0"
                          />
                          <div className="flex-grow min-w-0">
                            <h6 className="text-xs font-bold text-amber-950 truncate">{item.title}</h6>
                            <span className="text-[10px] text-amber-750 font-semibold">
                              Qty {item.quantity} • ₹{item.price} each
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and dates */}
                  <div className="pt-4 border-t border-amber-50 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-amber-850">Order Date:</span>
                      <span className="font-bold text-amber-950">{trackedOrder.orderDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-amber-850">Delivery Estimate:</span>
                      <span className="font-bold text-[#CFE5D4] text-emerald-950 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-lg flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {trackedOrder.estimatedDelivery}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-amber-850">Payment Status:</span>
                      <span className="font-bold text-emerald-800 uppercase tracking-wider text-[10px]">
                        {trackedOrder.paymentStatus} via {trackedOrder.paymentMethod}
                      </span>
                    </div>

                    {/* Gift Option check */}
                    {trackedOrder.items.some((i) => i.giftWrap) && (
                      <div className="p-3 rounded-xl bg-pink-50 border border-pink-100 text-[10px] text-pink-950 space-y-1">
                        <span className="font-bold flex items-center gap-1 uppercase tracking-wider leading-none">
                          <Gift className="w-3.5 h-3.5" /> Gift Wrapping Selected
                        </span>
                        <p className="italic">
                          "{trackedOrder.items.find((i) => i.giftWrap)?.wrapMessage}"
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Shipping Address */}
                  <div className="pt-4 border-t border-amber-50 space-y-1 text-xs">
                    <span className="font-bold text-amber-950 flex items-center gap-1.5 uppercase tracking-wider">
                      <MapPin className="w-3.5 h-3.5 text-amber-800" />
                      Shipping Address
                    </span>
                    <p className="text-amber-800/80 leading-relaxed text-[11px] pl-5">
                      {trackedOrder.shippingAddress}
                    </p>
                  </div>
                </div>

                {/* FAQ Quick block */}
                <div className="p-5 rounded-3xl bg-[#CFE5D4]/30 border border-emerald-100 text-xs text-emerald-950 space-y-2">
                  <span className="font-bold flex items-center gap-1">
                    <Clock className="w-4 h-4 text-emerald-800" /> Need Help or Rushed Slots?
                  </span>
                  <p className="text-emerald-900 leading-relaxed text-[11px]">
                    If you have a strict deadline (e.g., birthday or anniversary this week) or need to change your shipping address, feel free to drop our Art Teacher a direct message on <strong>WhatsApp at +91 98765 43210</strong>.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
