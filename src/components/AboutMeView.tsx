/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Sparkles, BookOpen, Smile, Award, ShieldCheck, HelpCircle, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AboutMeView() {
  const [selectedQuestion, setSelectedQuestion] = React.useState<string | null>(null);

  const teacherQA = [
    {
      q: 'How do you get that glossy, glass-like finish on the keychains?',
      a: 'After hand-painting the sculpted polymer clay with professional acrylic colors, I apply a layer of premium UV resin liquid glaze. It is cured under high-intensity UV lamps, which bonds and hardens it into a scratch-resistant, glossy glass-like seal that protects the painting from chips and moisture!'
    },
    {
      q: 'Are these safe for school backpacks and small children?',
      a: 'Absolutely! We use certified non-toxic polymer clay brands (like Premo and Sculpey) which are thoroughly baked to remove any plasticizers. The resin glaze is completely non-toxic and inert when fully cured. They are durable, but as with all handcrafted miniatures, keep them away from toddlers who might mistake them for actual food!'
    },
    {
      q: 'What inspired you to start Clay Tales alongside teaching art?',
      a: 'Teaching art in Pune has shown me how much joy tactile, physical craftsmanship brings to our highly digital lives. I started Clay Tales so that I could share tiny, pocket-sized stories with people around the country. Every keychain is a little piece of clay sculpture that sits in your hand, reminding you of cute animal friends or personal memories.'
    },
    {
      q: 'Can you replicate my actual pet dog or cat?',
      a: 'Yes, I love custom replica requests! During customized slot booking, you can share reference photos. I will study your pet’s unique fur markings, ear folds, and eye shapes to sculpt a cute miniature version in polymer clay.'
    }
  ];

  const craftMilestones = [
    { title: 'Sourcing Pure Polymer Clay', desc: 'Starting only with premium, non-toxic polymer clays known for flexibility and color retention.', icon: ShieldCheck },
    { title: 'Magnified Hand-Painting', desc: 'Painting cheeks, tiny smiles, and fur lines under high-definition magnifying lenses with acrylic.', icon: Sparkles },
    { title: 'Double UV Glazing', desc: 'Coated under protective UV resin shields for glass-like glossy shells that do not chip.', icon: Heart },
  ];

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Banner with Art Teacher Portrait Simulation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* Portrait illustration box */}
          <div className="relative aspect-square max-w-sm mx-auto md:max-w-none w-full bg-white rounded-3xl p-4 border border-amber-100 shadow-sm overflow-hidden group">
            {/* Visual Frame wrapper */}
            <div className="w-full h-full rounded-2xl overflow-hidden bg-[#F7D6E0]/20 relative flex items-center justify-center border border-amber-50">
              {/* Cozy Art Studio Background illustration */}
              <div className="absolute inset-0 bg-[#F7D6E0]/30 flex flex-col justify-between p-5">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-amber-950 bg-white px-2.5 py-1 rounded-full border border-amber-100">
                    Art Teacher Desk
                  </span>
                  <Award className="w-5 h-5 text-amber-900" />
                </div>
                
                {/* Decorative clay elements drawing inside */}
                <div className="w-40 h-40 bg-amber-950/5 rounded-full filter blur-xl self-center" />

                <div className="text-center font-serif text-sm italic text-amber-950">
                  "Every creation tells a tiny pocket story."
                </div>
              </div>

              {/* Simulated Portrait Avatar */}
              <div className="relative w-40 h-40 rounded-full border-4 border-white bg-white shadow-md overflow-hidden flex items-center justify-center">
                {/* Visual Avatar with brushes and happy smile */}
                <span className="font-serif text-5xl select-none">🎨</span>
              </div>
            </div>
          </div>

          {/* Warm Bio Details */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold tracking-widest uppercase text-amber-950 bg-[#CFE5D4] border border-emerald-200 px-3 py-1 rounded-full">
                Behind the Kiln
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
                Meet Your Art Teacher & Sculptor
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-amber-900/80 leading-relaxed">
              Hello! I am your lead sculptor and Art Teacher. Over years of guiding school kids and adults to discover tactile art, I fell deeply in love with the magic of miniature sculpting. 
            </p>

            <p className="text-xs sm:text-sm text-amber-900/80 leading-relaxed">
              At **Clay Tales**, every single keychain, name plate, or initial accessory is individually modeled by my hands, hand-painted with professional detail brushes, and glazed in premium UV resin. There are no templates or mass molds—each piggy, bear, or miniature bread loaf is completely unique.
            </p>

            <div className="flex gap-4 items-center pt-2">
              <div className="flex -space-x-3">
                <span className="w-9 h-9 rounded-full bg-pink-100 border-2 border-white flex items-center justify-center text-xs">🐷</span>
                <span className="w-9 h-9 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center text-xs">🦊</span>
                <span className="w-9 h-9 rounded-full bg-purple-100 border-2 border-white flex items-center justify-center text-xs">🥑</span>
              </div>
              <span className="text-xs font-bold text-amber-950">100% Sculpted by Hand with Love</span>
            </div>
          </div>
        </div>

        {/* Core Crafting Steps */}
        <div className="bg-white rounded-3xl border border-amber-100 p-6 sm:p-8 shadow-3xs space-y-6">
          <h3 className="font-serif text-xl font-bold text-amber-950 text-center">
            Our Handcrafted Curing Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {craftMilestones.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="p-5 rounded-2xl bg-[#FFF8F2] border border-amber-100/50 space-y-2.5 text-center flex flex-col items-center">
                  <div className="p-3 rounded-xl bg-amber-900 text-[#FFF8F2] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-sm font-bold text-amber-950">{step.title}</h4>
                  <p className="text-[11px] text-amber-800/80 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Q&A Cabinet */}
        <div className="bg-[#CFE5D4]/20 border border-emerald-100 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1.5">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-950">
              Art Teacher’s Q&A Cabinet
            </h3>
            <p className="text-xs text-amber-900/70">
              Click any question below to reveal the studio secrets from our lead artist.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {/* Questions selectors */}
            <div className="space-y-2 flex flex-col justify-between">
              {teacherQA.map((qa) => {
                const isSelected = selectedQuestion === qa.q;
                return (
                  <button
                    key={qa.q}
                    onClick={() => setSelectedQuestion(isSelected ? null : qa.q)}
                    className={`w-full text-left p-4 rounded-xl border flex items-center justify-between gap-3 text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                        : 'bg-white text-amber-950 border-amber-100 hover:bg-amber-50/50'
                    }`}
                  >
                    <span>{qa.q}</span>
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                  </button>
                );
              })}
            </div>

            {/* Answer Display */}
            <div className="bg-white rounded-2xl border border-amber-100 p-6 flex flex-col justify-center items-center text-center relative min-h-[150px]">
              <AnimatePresence mode="wait">
                {selectedQuestion ? (
                  <motion.div
                    key={selectedQuestion}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-2 text-left w-full"
                  >
                    <span className="text-[9px] uppercase font-bold text-amber-600">Answer Guide</span>
                    <p className="text-xs text-amber-850 leading-relaxed font-semibold">
                      {teacherQA.find((qa) => qa.q === selectedQuestion)?.a}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2.5 text-amber-600 flex flex-col items-center"
                  >
                    <HelpCircle className="w-10 h-10 text-amber-800/40" />
                    <span className="text-xs font-medium">Select a question to unlock the craft details!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
