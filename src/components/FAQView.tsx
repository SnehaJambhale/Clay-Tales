/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelpCircle, ChevronDown, Sparkles, Heart, ShieldCheck, Truck, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQItem } from '../types';

interface FAQViewProps {
  faqs: FAQItem[];
}

export default function FAQView({ faqs }: FAQViewProps) {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Pre-configured care checklist icons
  const careSteps = [
    {
      title: 'Resin Glazed Protection',
      desc: 'Our UV resin glaze is fully waterproof, meaning minor splashes or rain drops can be easily wiped dry with a cloth.',
      icon: Droplets,
    },
    {
      title: 'Gentle Cleansing',
      desc: 'If dusty, gently wipe with a moist cotton swab. Avoid using harsh chemicals, alcohol wipes, or hand sanitizers.',
      icon: ShieldCheck,
    },
    {
      title: 'Avoid Stress Strains',
      desc: 'While cured under UV light for durable toughness, miniature details (like tiny animal ears) should not be forcefully bent.',
      icon: Heart,
    },
  ];

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* FAQ Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] font-bold tracking-widest uppercase text-amber-900 bg-[#CFE5D4] border border-emerald-200 px-3.5 py-1 rounded-full">
            Help & Care Guidelines
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
            Frequently Asked Stories
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/80 max-w-lg mx-auto leading-relaxed">
            Everything you need to know about our hand-sculpting processes, safe non-toxic materials, protective UV glaze care, and gifting logistics.
          </p>
        </div>

        {/* Dual column: Lft care guide, Rgt expandable accordions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Care Guidelines Sidebar card */}
          <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm space-y-5 h-fit">
            <div className="border-b border-amber-50 pb-3">
              <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest block">Art Teacher Advice</span>
              <h3 className="font-serif text-base font-black text-amber-950">Keychain Care Guide</h3>
            </div>

            <div className="space-y-4">
              {careSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="space-y-1 text-xs text-amber-900 leading-relaxed">
                    <h4 className="font-bold text-amber-950 flex items-center gap-1.5 uppercase tracking-wider">
                      <Icon className="w-4 h-4 text-amber-800" />
                      {step.title}
                    </h4>
                    <p className="text-amber-800/80 text-[11px] leading-relaxed pl-5">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-amber-50 text-[10px] text-amber-600 font-semibold italic text-center">
              "Each ornament has a bit of my soul baked inside. Handle it with a smile!"
            </div>
          </div>

          {/* Accordion List pane */}
          <div className="md:col-span-2 space-y-3">
            {faqs.map((faq) => {
              const isOpen = expandedId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-amber-100 overflow-hidden shadow-3xs transition-all"
                >
                  {/* Accordion header trigger */}
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full text-left p-5 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-serif text-sm sm:text-base font-bold text-amber-950 leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-amber-900 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-pink-500' : ''
                      }`}
                    />
                  </button>

                  {/* Expandable Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 border-t border-amber-50/50 text-xs text-amber-850 leading-relaxed space-y-2">
                          <p className="whitespace-pre-line">{faq.answer}</p>
                          
                          {/* Categorical tag indicator */}
                          <div className="flex items-center gap-1 pt-3 text-[9px] uppercase font-bold text-amber-600 tracking-wider">
                            <Sparkles className="w-3 h-3 text-[#F7D6E0] fill-[#F7D6E0]" />
                            <span>Category: {faq.category}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
