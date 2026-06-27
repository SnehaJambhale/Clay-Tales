/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, User, ShieldAlert, Sparkles, LogIn, Lock, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; role: 'admin' | 'customer' }) => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [isRegisterMode, setIsRegisterMode] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const [role, setRole] = React.useState<'customer' | 'admin'>('customer');

  const [adminStatus, setAdminStatus] = React.useState<{ hasAdmin: boolean; adminEmail: string | null }>({
    hasAdmin: false,
    adminEmail: null,
  });

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  // Fetch single-admin status on mount/modal-open
  React.useEffect(() => {
    if (isOpen) {
      setError('');
      fetch('/api/auth/status')
        .then((res) => res.json())
        .then((data) => {
          setAdminStatus(data);
          // If admin already exists, reset role to customer by default
          if (data.hasAdmin) {
            setRole('customer');
          }
        })
        .catch((err) => console.error('Error fetching admin status:', err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const url = isRegisterMode ? '/api/auth/register' : '/api/auth/login';
      const payload = isRegisterMode
        ? { name, email, password, role }
        : { email, password };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || 'Authentication failed. Please verify credentials.');
      }

      onLoginSuccess(result.user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Connection error with the server.');
    } finally {
      setLoading(false);
    }
  };

  const handleShortcutLogin = async (selectedRole: 'admin' | 'customer') => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/quick-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: selectedRole }),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || 'Quick login failed.');
      }
      onLoginSuccess(result.user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Quick login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-amber-950/40 backdrop-blur-xs cursor-pointer" />

      {/* Main Body */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl border border-amber-100 max-w-sm w-full relative z-10 shadow-2xl p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 cursor-pointer"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {/* Brand Banner */}
        <div className="text-center space-y-2 mb-6">
          <span className="font-serif text-xl font-bold tracking-tight text-amber-950 flex items-center justify-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-full bg-[#F7D6E0] border border-amber-300"></span>
            Clay Tales
          </span>
          <p className="text-xs text-amber-700 font-medium">Every Creation Tells a Story</p>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-amber-100 mb-5 text-sm font-bold text-amber-850">
          <button
            type="button"
            onClick={() => setIsRegisterMode(false)}
            className={`flex-1 pb-2.5 transition-all cursor-pointer ${
              !isRegisterMode ? 'text-amber-950 border-b-2 border-amber-950' : 'text-amber-600/60'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setIsRegisterMode(true)}
            className={`flex-1 pb-2.5 transition-all cursor-pointer ${
              isRegisterMode ? 'text-amber-950 border-b-2 border-amber-950' : 'text-amber-600/60'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegisterMode && (
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-amber-900 uppercase">Your Name</span>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-amber-700/60" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sahil Sen"
                  className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-amber-900 uppercase">Email address</span>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-amber-700/60" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-amber-900 uppercase">Secret Password</span>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-amber-700/60" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          {isRegisterMode && (
            <div className="space-y-1.5 pb-1">
              <span className="text-[10px] font-bold text-amber-900 uppercase block">I want to register as:</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setRole('customer')}
                  className={`px-3 py-2 rounded-xl border text-[10px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                    role === 'customer'
                      ? 'bg-amber-950 text-white border-amber-950'
                      : 'bg-[#FFF8F2] text-amber-800 border-amber-200 hover:bg-amber-100/50'
                  }`}
                >
                  Customer
                </button>
                <button
                  type="button"
                  disabled={adminStatus.hasAdmin}
                  onClick={() => {
                    if (!adminStatus.hasAdmin) setRole('admin');
                  }}
                  className={`px-3 py-2 rounded-xl border text-[10px] font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
                    role === 'admin'
                      ? 'bg-amber-950 text-white border-amber-950'
                      : adminStatus.hasAdmin
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-50'
                      : 'bg-[#FFF8F2] text-amber-800 border-amber-200 hover:bg-amber-100/50'
                  }`}
                  title={adminStatus.hasAdmin ? `Admin account already exists: ${adminStatus.adminEmail}` : 'Register single-admin account'}
                >
                  <span>Admin</span>
                </button>
              </div>
              {adminStatus.hasAdmin && (
                <p className="text-[9px] text-amber-700/85 mt-1 text-center font-medium leading-relaxed">
                  🔒 Admin status locked. Only 1 account permitted.
                </p>
              )}
            </div>
          )}

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-100 text-rose-800 text-[11px] rounded-xl leading-relaxed">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-amber-950 hover:bg-amber-900 text-[#FFF8F2] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : isRegisterMode ? 'Join Clay Tales' : 'Log In'}
          </button>
        </form>

        {/* Shortcut Quick Test Logins */}
        <div className="mt-6 pt-5 border-t border-amber-100 space-y-2.5">
          <span className="text-[9px] font-bold text-amber-700 uppercase tracking-widest text-center block">
            🚀 Quick Test Shortcut Buttons
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleShortcutLogin('admin')}
              className="px-3.5 py-2.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-[10px] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-800" />
              As Art Teacher
            </button>
            <button
              onClick={() => handleShortcutLogin('customer')}
              className="px-3.5 py-2.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-[10px] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <User className="w-3.5 h-3.5 text-amber-800" />
              As Customer
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
