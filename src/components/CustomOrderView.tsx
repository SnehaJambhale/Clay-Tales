/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Send, Sparkles, AlertCircle, FileText, Calendar, ShoppingCart, Check, HelpCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CustomRequest } from '../types';

interface CustomOrderProps {
  onSubmitCustomRequest: (request: Partial<CustomRequest>) => Promise<CustomRequest>;
}

export default function CustomOrderView({ onSubmitCustomRequest }: CustomOrderProps) {
  // Form State
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [quantity, setQuantity] = React.useState(1);
  const [preferredDate, setPreferredDate] = React.useState('');
  const [inspirationImage, setInspirationImage] = React.useState('');

  // Design Chat State (Gemini)
  const [chatInput, setChatInput] = React.useState('');
  const [chatMessages, setChatMessages] = React.useState<
    { sender: 'user' | 'teacher'; text: string; date: string }[]
  >([
    {
      sender: 'teacher',
      text: "Hello! I am your Clay Tales Design Assistant and Art Teacher. 🎨 Tell me about the custom keychain or gift you have in mind! What shape, colors, or cute elements would you like? I can help you refine your design before you submit the form.",
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isChatLoading, setIsChatLoading] = React.useState(false);

  // Submission Status
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [successRequest, setSuccessRequest] = React.useState<CustomRequest | null>(null);

  // Pre-configured inspiration URLs
  const inspirationPlaceholders = [
    { name: 'Cute Pet Photo', url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80' },
    { name: 'Kawaii Illustration', url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&q=80' },
    { name: 'Floral initials', url: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=400&q=80' },
  ];

  // AI Chat refined idea function
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput;
    setChatMessages((prev) => [
      ...prev,
      {
        sender: 'user',
        text: userMsg,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/gemini/design-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea: userMsg }),
      });
      const data = await res.json();
      
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'teacher',
          text: data.response,
          date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      console.error(err);
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'teacher',
          text: 'Oh dear! Our clay kiln is a bit warm and the server was interrupted. That sounds like a lovely idea though! Feel free to copy your description into the form directly.',
          date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleApplyRefinedIdea = (text: string) => {
    // Strip assistant conversational fluff to leave design ideas
    const cleanedText = text
      .replace(/Hello!|Welcome back!|I would love to help you with that!|Sure thing!/gi, '')
      .trim();
    setDescription(cleanedText);
  };

  // Form submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !description) return;

    setIsSubmitting(true);
    try {
      const req: Partial<CustomRequest> = {
        name,
        email,
        phone,
        description,
        quantity: Number(quantity),
        preferredDate,
        inspirationImage: inspirationImage || undefined,
      };

      const result = await onSubmitCustomRequest(req);
      setSuccessRequest(result);

      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setDescription('');
      setQuantity(1);
      setPreferredDate('');
      setInspirationImage('');
    } catch (error) {
      console.error('Error submitting custom order:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Page Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] font-bold tracking-widest uppercase text-pink-950 bg-[#F7D6E0] border border-pink-200 px-3 py-1 rounded-full">
            Clay Tales Workshop
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
            Personalized Custom Artworks
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/80 max-w-xl mx-auto leading-relaxed">
            Have a unique keychain or gift idea? Work directly with our Gemini-powered Art Teacher Assistant to refine your concept, choose colors, and submit a custom order proposal!
          </p>
        </div>

        {/* Dual-Pane Workshop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LFT PANE: ART TEACHER DESIGN CHAT (Gemini) */}
          <div className="bg-white rounded-3xl border border-amber-100 overflow-hidden flex flex-col h-[650px] shadow-sm">
            {/* Chat Header */}
            <div className="bg-amber-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7D6E0] border-2 border-white flex items-center justify-center font-serif text-amber-950 font-black text-sm">
                  CT
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-pink-100 leading-none">Design Workshop</h4>
                  <span className="font-serif text-base font-bold">Art Teacher Assistant</span>
                </div>
              </div>
              <span className="text-[10px] font-bold bg-[#CFE5D4] text-emerald-950 px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-800 animate-spin" />
                Online Helper
              </span>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow p-5 overflow-y-auto space-y-4 bg-amber-50/10">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed space-y-2.5 ${
                      msg.sender === 'user'
                        ? 'bg-amber-900 text-white rounded-br-none'
                        : 'bg-[#FFF8F2] text-amber-950 border border-amber-100 rounded-bl-none'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    <div className="flex justify-between items-center text-[9px] opacity-75">
                      <span>{msg.date}</span>
                      {msg.sender === 'teacher' && (
                        <button
                          onClick={() => handleApplyRefinedIdea(msg.text)}
                          className="text-pink-700 font-bold hover:underline cursor-pointer flex items-center gap-1 pl-4"
                          title="Click to copy into Specification form"
                        >
                          <FileText className="w-3 h-3" /> Apply to Form
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#FFF8F2] border border-amber-100 rounded-2xl rounded-bl-none p-4 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-amber-900 animate-spin" />
                    <span className="text-xs text-amber-800 italic">Teacher is sketching ideas...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleSendChat} className="p-4 border-t border-amber-100 bg-white flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask teacher: 'A lavender piglet wearing a crown with gold sparkles...'"
                className="flex-grow bg-[#FFF8F2] border border-amber-200 rounded-2xl px-4 py-3 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500 placeholder-amber-700/50"
              />
              <button
                type="submit"
                className="bg-amber-900 hover:bg-amber-950 text-white px-4 py-3 rounded-2xl font-bold text-xs flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* RGT PANE: CUSTOM SPECIFICATION FORM */}
          <div className="bg-white rounded-3xl border border-amber-100 p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-amber-950 border-b border-amber-50 pb-4">
              Custom Order Specification
            </h3>

            {/* Success Overlay */}
            <AnimatePresence>
              {successRequest && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-6 rounded-2xl bg-[#CFE5D4] border border-emerald-300 text-emerald-950 space-y-4"
                >
                  <div className="flex items-center gap-2.5">
                    <Check className="w-6 h-6 bg-emerald-700 text-white rounded-full p-0.5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-base">Request Submitted Successfully!</h4>
                      <span className="text-xs font-semibold text-emerald-800">
                        Request ID: <strong className="text-emerald-950">{successRequest.id}</strong>
                      </span>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed">
                    Thank you, {successRequest.name}! Our Art Teacher has received your custom order proposal. Our AI assistant has pre-analyzed the design requirements (sculpting steps, clay mixes, and UV curing tips) to speed up our custom slot planning. We will email/WhatsApp you within 24 hours to confirm the draft, slot schedule, and delivery coordinates!
                  </p>

                  {successRequest.aiAnalysis && (
                    <div className="p-3 bg-white/60 border border-emerald-200/50 rounded-xl text-[11px] leading-relaxed text-amber-950">
                      <h5 className="font-bold mb-1.5 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
                        AI Pre-Analysis for Art Teacher
                      </h5>
                      <p className="whitespace-pre-wrap italic">{successRequest.aiAnalysis}</p>
                    </div>
                  )}

                  <button
                    onClick={() => setSuccessRequest(null)}
                    className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl"
                  >
                    Submit Another Custom Design Request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {!successRequest && (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* Name & Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-950">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sahil Sen"
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-950">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sbiclerksahil@gmail.com"
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-950">Phone Number (WhatsApp Preferred)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-950">Preferred Delivery Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-amber-700/60" />
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Refined Custom Idea Description */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-amber-950">Describe Your Clay Idea *</label>
                    <span className="text-[10px] text-amber-600 font-semibold italic">Tip: Copy ideas from AI assistant</span>
                  </div>
                  <textarea
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details about size, shapes, colors, and characters..."
                    rows={4}
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl p-4 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                  />
                </div>

                {/* Quantity */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-amber-950">Estimated Quantity Needed</label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-full bg-amber-50 border border-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-amber-950 text-xs">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-full bg-amber-50 border border-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Inspiration Image upload placeholder */}
                <div className="space-y-2.5 pt-2">
                  <label className="text-xs font-bold text-amber-950 block">Inspiration Image / Reference</label>
                  <div className="grid grid-cols-3 gap-3">
                    {inspirationPlaceholders.map((p) => {
                      const isSelected = inspirationImage === p.url;
                      return (
                        <div
                          key={p.name}
                          onClick={() => setInspirationImage(p.url)}
                          className={`rounded-xl overflow-hidden aspect-square border-2 relative cursor-pointer group transition-all ${
                            isSelected ? 'border-amber-950 scale-102 shadow-sm' : 'border-amber-100'
                          }`}
                        >
                          <img src={p.url} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[9px] py-1 text-center font-semibold truncate px-1">
                            {p.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2">
                    <input
                      type="text"
                      value={inspirationImage}
                      onChange={(e) => setInspirationImage(e.target.value)}
                      placeholder="Or paste custom image URL (optional)"
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-full bg-amber-950 hover:bg-amber-900 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing with Gemini & Saving Slot...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-[#F7D6E0] fill-[#F7D6E0] animate-bounce" />
                        Submit Design Proposal (Free Review)
                      </>
                    )}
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
