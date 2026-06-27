/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Instagram, Sparkles, MessageCircle, Send, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactView() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [message, setMessage] = React.useState('');

  const [isSending, setIsSending] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSuccess(true);
      // Reset form
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 800);
  };

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Contact Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] font-bold tracking-widest uppercase text-amber-900 bg-amber-100 border border-amber-200 px-3.5 py-1 rounded-full">
            Connect With the Artist
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
            Let's Shape Your Stories
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/80 max-w-lg mx-auto leading-relaxed">
            Have questions about customized packaging, wholesale teacher gift packs, corporate keychains, or shipping schedules? Drop us a line below!
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* LFT: Social Touchpoints & Google Map Mockup */}
          <div className="space-y-6 flex flex-col justify-between">
            {/* Direct Connect Cards */}
            <div className="bg-white rounded-3xl border border-amber-100 p-6 sm:p-8 shadow-sm space-y-5">
              <h3 className="font-serif text-xl font-bold text-amber-950">Direct Studio Connect</h3>
              
              <div className="space-y-4">
                {/* Phone/WhatsApp */}
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#CFE5D4]/40 hover:bg-[#CFE5D4]/60 border border-emerald-100 transition-all text-emerald-950 text-xs font-semibold group cursor-pointer"
                >
                  <div className="p-3 rounded-xl bg-emerald-600 text-white group-hover:scale-105 transition-all">
                    <MessageCircle className="w-5 h-5 fill-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">WhatsApp Chat Connect</h4>
                    <p className="text-emerald-900/80 text-[11px] leading-relaxed font-normal">
                      Instant response during studio hours. Let's talk color palettes!
                    </p>
                    <span className="text-xs font-bold font-serif underline">+91 98765 43210</span>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/ClayTalesArt"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7D6E0]/40 hover:bg-[#F7D6E0]/60 border border-pink-100 transition-all text-pink-950 text-xs font-semibold group cursor-pointer"
                >
                  <div className="p-3 rounded-xl bg-pink-600 text-white group-hover:scale-105 transition-all">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Follow Instagram DM</h4>
                    <p className="text-pink-900/80 text-[11px] leading-relaxed font-normal">
                      Catch daily sculpting reels, kiln unpacking, and clay tips.
                    </p>
                    <span className="text-xs font-bold underline">@ClayTalesArt</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Google Map Mockup Frame representing Baner Pune */}
            <div className="bg-white rounded-3xl border border-amber-100 p-4 shadow-sm flex-grow min-h-[250px] relative overflow-hidden flex flex-col justify-between">
              <div className="absolute inset-0 bg-amber-50">
                {/* Visual grid representing map streets */}
                <div className="absolute inset-0 opacity-[0.06]" style={{
                  backgroundImage: 'radial-gradient(circle, #000 10%, transparent 11%)',
                  backgroundSize: '20px 20px'
                }}></div>

                {/* Simulated streets, rivers, and pins */}
                <div className="absolute h-1.5 w-full bg-amber-100 top-1/3 left-0 rotate-3"></div>
                <div className="absolute h-1.5 w-full bg-amber-100 top-2/3 left-0 -rotate-2"></div>
                <div className="absolute w-1.5 h-full bg-amber-100 left-1/3 top-0 rotate-12"></div>
                <div className="absolute w-1.5 h-full bg-amber-100 left-2/3 top-0 -rotate-6"></div>

                {/* Riverside curve */}
                <div className="absolute w-12 h-full bg-sky-100 right-0 top-0 rounded-l-full opacity-30"></div>

                {/* Red Pin for Clay Tales */}
                <div className="absolute top-[45%] left-[48%] flex flex-col items-center">
                  <div className="relative">
                    <MapPin className="w-7 h-7 text-rose-600 fill-rose-100 animate-bounce" />
                    <span className="absolute top-1.5 left-2 w-2 h-2 rounded-full bg-rose-600"></span>
                  </div>
                  <div className="bg-amber-950 text-white text-[9px] font-bold px-2 py-0.5 rounded-md shadow-md shrink-0 select-none whitespace-nowrap mt-1">
                    Clay Tales Cozy Studio
                  </div>
                </div>
              </div>

              {/* Address detail bar */}
              <div className="relative z-10 bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-amber-100 text-xs text-amber-950 flex items-start gap-2.5 mt-auto shadow-sm">
                <MapPin className="w-4 h-4 text-amber-900 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-black">Clay Tales Workshop Location</h4>
                  <p className="text-amber-800 text-[11px] leading-relaxed">
                    Flat 402, Lotus Residency, Baner Road (Opposite Starbucks), Baner, Pune, Maharashtra - 411045
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RGT: Interactive message form */}
          <div className="bg-white rounded-3xl border border-amber-100 p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-amber-950 border-b border-amber-50 pb-4">
              Write a message to our Studio
            </h3>

            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-5 rounded-2xl bg-[#CFE5D4] border border-emerald-300 text-emerald-950 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <Check className="w-5.5 h-5.5 bg-emerald-700 text-white rounded-full p-0.5" />
                    <h4 className="font-bold">Message sent!</h4>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Thank you! Our Art Teacher has received your query. We will check the mailbox as soon as the current batch of clay ornaments finishes heating in the kiln. We will reply to your email within 1 business day!
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-lg"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {!success && (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs text-amber-950">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sahil Sen"
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sbiclerksahil@gmail.com"
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold">Subject (Optional)</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Wholesale bulk discounts / Gifting inquiry..."
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold">Your Message *</label>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell our Art Teacher about your gifting ideas, delivery locations, or custom clay requirements..."
                    rows={5}
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl p-4 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3 bg-amber-950 hover:bg-amber-900 text-white font-bold uppercase tracking-wider rounded-full shadow-xs cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {isSending ? 'Firing message...' : 'Send Message to Art Teacher'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
