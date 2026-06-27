/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, Heart, ArrowRight, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#5D4037] text-[#FFF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#F7D6E0]"></span>
              Clay Tales
            </h3>
            <p className="text-[#FFF8F2]/80 text-xs leading-relaxed font-light">
              Whimsical, high-gloss polymer clay keychains and personalized custom gifts. Hand-sculpted, baked, hand-painted, and finished with durable UV resin glaze with pure love.
            </p>
            <p className="text-[#F27D26] text-xs font-bold uppercase tracking-widest">
              Every Creation Tells a Story.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-[#CFE5D4]">Explore</h4>
            <ul className="space-y-2.5 text-xs text-[#FFF8F2]/75 uppercase tracking-wider">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-white transition-colors cursor-pointer">
                  Shop Collection
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('portfolio')} className="hover:text-white transition-colors cursor-pointer">
                  Art Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('custom')} className="hover:text-white transition-colors cursor-pointer">
                  Custom Orders
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('tracker')} className="hover:text-white transition-colors cursor-pointer">
                  Track Your Order
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care / Policies */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-[#CFE5D4]">Our Shop Policies</h4>
            <ul className="space-y-2.5 text-xs text-[#FFF8F2]/75 uppercase tracking-wider">
              <li>
                <span className="hover:text-white cursor-pointer transition-colors" title="Refund Policy">
                  Refund & Cancellation
                </span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer transition-colors" title="Shipping Policy">
                  Shipping & Delivery
                </span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer transition-colors" title="Privacy Policy">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer transition-colors" title="Terms of Service">
                  Terms & Conditions
                </span>
              </li>
              <li className="flex items-center gap-1.5 pt-2 text-[#CFE5D4] text-xs font-semibold normal-case">
                <Phone className="w-3.5 h-3.5" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-[#CFE5D4]">Join the Studio</h4>
            <p className="text-[#FFF8F2]/80 text-xs leading-relaxed font-light">
              Subscribe to get notified about new collections, custom slots, and cute clay sculpting tips!
            </p>
            {subscribed ? (
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-medium text-center animate-fade-in">
                🎉 Welcome to the family!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-white/30 w-full"
                />
                <button
                  type="submit"
                  className="bg-[#F7D6E0] text-[#5D4037] font-bold p-3 rounded-full hover:bg-[#F7D6E0]/90 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Social Icons */}
            <div className="flex gap-4 pt-4 border-t border-white/10">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-[#CFE5D4] hover:text-white transition-colors"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-[#CFE5D4] hover:text-white transition-colors"
                title="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@claytales.com"
                className="text-[#CFE5D4] hover:text-white transition-colors"
                title="Email Us"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-[#FFF8F2]/60 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Clay Tales. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Sculpted with <Heart className="w-3.5 h-3.5 text-[#F7D6E0] fill-[#F7D6E0]" /> by an Art Teacher in Pune.
          </p>
        </div>
      </div>
    </footer>
  );
}
