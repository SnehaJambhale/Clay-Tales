/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingBag, Heart, ShieldAlert, LogOut, User, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { OrderItem } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: OrderItem[];
  setIsCartOpen: (open: boolean) => void;
  wishlist: string[];
  user: { name: string; role: 'admin' | 'customer' } | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cart,
  setIsCartOpen,
  wishlist,
  user,
  onOpenLogin,
  onLogout,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop Catalog' },
    { id: 'portfolio', label: 'Portfolio Gallery' },
    { id: 'custom', label: 'Custom Orders' },
    { id: 'tracker', label: 'Track Order' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#FFF8F2]/95 backdrop-blur-md border-b border-[#5D4037]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex flex-col justify-center cursor-pointer" onClick={() => setActiveTab('home')}>
            <span className="font-serif text-2xl font-bold tracking-tight text-[#5D4037] flex items-center gap-1.5">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#F7D6E0] border border-[#5D4037]/30"></span>
              <span className="italic font-light">Clay</span> Tales
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#5D4037]/75 -mt-0.5 font-medium">
              Every Creation Tells a Story
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 ${
                    isActive
                      ? 'text-[#5D4037] bg-[#5D4037]/5'
                      : 'text-[#5D4037]/70 hover:text-[#5D4037] hover:bg-[#5D4037]/5'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute bottom-1.5 left-4 right-4 h-[1px] bg-[#5D4037] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* User Controls and Cart */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Admin Badge */}
            {user?.role === 'admin' && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold border ${
                  activeTab === 'admin'
                    ? 'bg-[#5D4037] text-[#FFF8F2] border-[#5D4037]'
                    : 'bg-[#5D4037]/5 text-[#5D4037] border-[#5D4037]/20 hover:bg-[#5D4037]/10'
                } transition-all`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Admin
              </button>
            )}

            {/* Wishlist Button */}
            <button
              onClick={() => setActiveTab('shop')} // Direct to shop with wishlist items
              className="relative p-2 rounded-full text-[#5D4037]/70 hover:bg-[#5D4037]/5 hover:text-[#5D4037] transition-all cursor-pointer"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F7D6E0] border border-[#5D4037]/20 text-[#5D4037] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full text-[#5D4037]/70 hover:bg-[#5D4037]/5 hover:text-[#5D4037] transition-all cursor-pointer"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#CFE5D4] border border-[#5D4037]/20 text-[#5D4037] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Login/Logout */}
            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-[#5D4037]/20">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-bold text-[#5D4037]">{user.name}</span>
                  <span className="text-[9px] text-[#5D4037]/60 uppercase tracking-wider capitalize">{user.role}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-full text-[#5D4037]/75 hover:bg-red-50 hover:text-red-700 transition-all cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5D4037] text-[#FFF8F2] hover:bg-[#5D4037]/90 text-[11px] uppercase tracking-[0.2em] font-bold transition-all cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full text-[#5D4037]"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#CFE5D4] border border-[#5D4037]/20 text-[#5D4037] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#5D4037] hover:bg-[#5D4037]/5 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFF8F2] border-b border-[#5D4037]/10 px-4 pt-2 pb-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-xs uppercase tracking-[0.15em] font-semibold ${
                activeTab === item.id
                  ? 'bg-[#5D4037]/5 text-[#5D4037] font-bold'
                  : 'text-[#5D4037]/80 hover:bg-[#5D4037]/5 hover:text-[#5D4037]'
              }`}
            >
              {item.label}
            </button>
          ))}
          {user?.role === 'admin' && (
            <button
              onClick={() => {
                setActiveTab('admin');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2.5 rounded-lg text-xs uppercase tracking-[0.15em] font-bold bg-[#5D4037] text-white"
            >
              Admin Dashboard
            </button>
          )}
          <div className="pt-3 border-t border-[#5D4037]/10 flex items-center justify-between">
            {user ? (
              <div className="flex items-center gap-2 justify-between w-full">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#5D4037]">{user.name}</span>
                  <span className="text-[10px] text-[#5D4037]/60 uppercase tracking-wider capitalize">{user.role}</span>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenLogin();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg bg-[#5D4037] text-[#FFF8F2] font-semibold text-xs uppercase tracking-widest"
              >
                <User className="w-3.5 h-3.5" />
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
