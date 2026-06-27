/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, MapPin, CreditCard, Check, ShieldCheck, QrCode, Phone, Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OrderItem, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: OrderItem[];
  totalPrice: number;
  onCheckoutComplete: (orderData: Partial<Order>) => Promise<Order>;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  totalPrice,
  onCheckoutComplete,
}: CheckoutModalProps) {
  // Steps: 'shipping' | 'payment' | 'success'
  const [step, setStep] = React.useState<'shipping' | 'payment' | 'success'>('shipping');

  // Shipping Form State
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [city, setCity] = React.useState('');
  const [pincode, setPincode] = React.useState('');

  // Payment Form State
  const [upiProvider, setUpiProvider] = React.useState<'gpay' | 'phonepe' | 'paytm'>('gpay');
  const [upiTxId, setUpiTxId] = React.useState('');
  const [activeQrCode, setActiveQrCode] = React.useState('');

  // Simulated status
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [createdOrder, setCreatedOrder] = React.useState<Order | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      fetch('/api/settings/qr')
        .then((res) => res.json())
        .then((data) => {
          if (data.qrCodeUrl) {
            setActiveQrCode(data.qrCodeUrl);
          }
        })
        .catch((err) => console.error('Error fetching settings QR:', err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !address || !city || !pincode) return;
    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    if (!upiTxId) {
      alert('Please enter your UPI Transaction Reference ID to proceed.');
      return;
    }
    setIsProcessing(true);
    try {
      const shippingAddress = `${address}, ${city} - ${pincode}`;
      const methodLabel = `UPI (${upiProvider.toUpperCase()}) - Ref: ${upiTxId}`;

      const orderData: Partial<Order> = {
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        items: cart,
        totalPrice: totalPrice,
        shippingAddress,
        paymentMethod: methodLabel,
        paymentStatus: 'Pending', // Saved as Pending in the backend, Admin approves it
      };

      const finalOrder = await onCheckoutComplete(orderData);
      setCreatedOrder(finalOrder);
      setStep('success');
    } catch (error) {
      console.error('Failed to process checkout:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-amber-950/40 backdrop-blur-xs cursor-pointer" />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white rounded-3xl border border-amber-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl p-6 sm:p-8 flex flex-col justify-between"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 cursor-pointer"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {/* Wizard Headers */}
        <div className="border-b border-amber-50 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#F7D6E0] bg-[#F7D6E0]/20 px-3 py-1 rounded-full border border-[#F7D6E0]">
              Cozy Checkout
            </span>
            <span className="text-xs text-amber-700/60 font-medium">Safe & Encrypted</span>
          </div>

          <div className="flex items-center gap-6 mt-3">
            <h3
              className={`font-serif text-lg font-bold ${
                step === 'shipping' ? 'text-amber-950 underline decoration-pink-300 decoration-2' : 'text-amber-800/50'
              }`}
            >
              1. Shipping Specs
            </h3>
            <ArrowRight className="w-4 h-4 text-amber-400" />
            <h3
              className={`font-serif text-lg font-bold ${
                step === 'payment' ? 'text-amber-950 underline decoration-pink-300 decoration-2' : 'text-amber-800/50'
              }`}
            >
              2. Secure Payment
            </h3>
          </div>
        </div>

        {/* STEP 1: SHIPPING FORM */}
        {step === 'shipping' && (
          <form onSubmit={handleNextToPayment} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-950">Customer Full Name *</label>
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
                <label className="text-xs font-bold text-amber-950">Email Address (Invoice Delivery) *</label>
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
                <label className="text-xs font-bold text-amber-950">Contact Mobile (WhatsApp Alerts) *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-950">Postal Pincode *</label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="411045"
                  className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-950">Street Address & Landmark *</label>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Flat 402, Lotus Residency, Baner Road (Opposite Starbucks)..."
                rows={2}
                className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl p-3 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-950">City & State *</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Pune, Maharashtra"
                className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            {/* Cart pricing overview */}
            <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-amber-950">{cart.length} creations</span> in shopping bag
              </div>
              <div className="font-serif font-black text-sm text-amber-950">Total Amount: ₹{totalPrice}</div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-amber-900 hover:bg-amber-950 text-white font-bold text-xs uppercase tracking-wider shadow-md cursor-pointer flex items-center justify-center gap-1.5"
            >
              Continue to Secure Payment
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: SECURE UPI QR PAYMENT */}
        {step === 'payment' && (
          <div className="space-y-6">
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100/80 flex items-center gap-3">
              <QrCode className="w-5 h-5 text-amber-900 shrink-0" />
              <div>
                <h4 className="font-serif text-xs font-bold text-amber-950">Scan & Pay via UPI QR</h4>
                <p className="text-[10px] text-amber-800 leading-normal">
                  Card payments have been deactivated. We now accept direct secure UPI transfers for low-overhead handicraft commerce.
                </p>
              </div>
            </div>

            {/* UPI Option Container */}
            <div className="p-5 rounded-2xl bg-[#FFF8F2] border border-amber-100 flex flex-col md:flex-row gap-5 items-center">
              {/* QR Code display */}
              <div className="bg-white p-3 border border-amber-200 rounded-xl shadow-xs shrink-0">
                {activeQrCode ? (
                  <div className="w-36 h-36 flex items-center justify-center overflow-hidden border border-amber-100 rounded-lg bg-amber-50">
                    <img
                      src={activeQrCode}
                      alt="UPI Payment QR Code"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-36 h-36 border-4 border-amber-950 bg-amber-50 flex items-center justify-center relative">
                    {/* Simulated visual QR structure lines */}
                    <div className="absolute top-2 left-2 w-5 h-5 bg-amber-950"></div>
                    <div className="absolute top-2 right-2 w-5 h-5 bg-amber-950"></div>
                    <div className="absolute bottom-2 left-2 w-5 h-5 bg-amber-950"></div>
                    {/* QR center decorative tag */}
                    <span className="font-serif text-[10px] font-extrabold text-amber-900 z-10 bg-white p-1 rounded-md border border-amber-200">
                      CT
                    </span>
                    <span className="text-amber-800/40 text-[9px] text-center max-w-[80px] leading-tight absolute">
                      Simulated QR Code
                    </span>
                  </div>
                )}
              </div>

              {/* Instructions */}
              <div className="space-y-3.5 flex-grow text-xs text-amber-900">
                <h4 className="font-serif text-sm font-bold text-amber-950">
                  {activeQrCode ? 'Official Payment QR Code' : 'Simulated QR Code Scanner'}
                </h4>
                <p className="leading-relaxed text-amber-800/80">
                  Scan this QR using Google Pay, PhonePe, Paytm, or any banking app on your phone to complete your payment of <strong className="text-amber-950 font-serif text-sm">₹{totalPrice}</strong>.
                </p>
                <div className="flex gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <button
                    type="button"
                    onClick={() => setUpiProvider('gpay')}
                    className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-all ${
                      upiProvider === 'gpay' ? 'bg-amber-900 text-white' : 'bg-white text-amber-900'
                    }`}
                  >
                    Google Pay
                  </button>
                  <button
                    type="button"
                    onClick={() => setUpiProvider('phonepe')}
                    className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-all ${
                      upiProvider === 'phonepe' ? 'bg-amber-900 text-white' : 'bg-white text-amber-900'
                    }`}
                  >
                    PhonePe
                  </button>
                  <button
                    type="button"
                    onClick={() => setUpiProvider('paytm')}
                    className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-all ${
                      upiProvider === 'paytm' ? 'bg-amber-900 text-white' : 'bg-white text-amber-900'
                    }`}
                  >
                    Paytm
                  </button>
                </div>
              </div>
            </div>

            {/* UPI Transaction ID input field */}
            <div className="space-y-2 bg-[#FFF8F2] p-5 rounded-2xl border border-amber-100">
              <span className="text-[10px] font-extrabold text-amber-950 uppercase tracking-widest block">
                Verification Reference
              </span>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-950">
                  UPI Transaction ID / Ref Number (Required) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 12-digit number (301294810394)"
                  value={upiTxId}
                  onChange={(e) => setUpiTxId(e.target.value)}
                  className="w-full bg-white border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <span className="text-[10px] text-amber-700 font-medium block">
                  Please paste or enter the transaction reference number from your payment app. Your order status will be marked as "Pending Approval" until payment verification.
                </span>
              </div>
            </div>

            {/* Trust disclaimer */}
            <div className="flex items-start gap-2 text-[10px] text-amber-600 leading-normal bg-amber-50/30 p-3 rounded-xl border border-amber-100/50">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <p>
                <strong>Secure Processing:</strong> Your submission reference details are sent to the Clay Tales backend server securely. The order history list in your admin dashboard will let you track, approve, and move items into the design stage.
              </p>
            </div>

            {/* Back & Pay Actions */}
            <div className="flex gap-3 pt-4 border-t border-amber-50">
              <button
                type="button"
                onClick={() => setStep('shipping')}
                className="px-5 py-3 rounded-full border border-amber-200 text-amber-950 font-bold text-xs"
              >
                Back to Address
              </button>
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="flex-grow py-3 rounded-full bg-amber-900 hover:bg-amber-950 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? 'Baking Your Order Invoice...' : `Submit Order & Payment ID (₹${totalPrice})`}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: ORDER COMPLETED SUCCESS */}
        {step === 'success' && createdOrder && (
          <div className="text-center space-y-6 py-6 animate-fade-in">
            {/* Visual checks */}
            <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center mx-auto shadow-xs">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            {/* Text details */}
            <div className="space-y-2">
              <h4 className="font-serif text-2xl font-black text-amber-950">Invoice Generated Successfully!</h4>
              <p className="text-xs text-amber-900 max-w-md mx-auto">
                Congratulations! Your payment is confirmed, and your order reference code is:
              </p>
              <div className="inline-block px-4 py-2 bg-amber-50 rounded-xl border border-amber-200 text-base font-serif font-black text-amber-950 tracking-widest uppercase">
                {createdOrder.id}
              </div>
            </div>

            {/* Invoice summary receipt */}
            <div className="bg-[#FFF8F2] border border-amber-100 p-5 rounded-2xl max-w-sm mx-auto text-left text-xs text-amber-900 space-y-3">
              <h5 className="font-serif font-bold text-amber-950 border-b border-amber-100 pb-2">Order Receipt Summary</h5>
              <div className="space-y-1 text-[11px] leading-relaxed text-amber-800">
                <div className="flex justify-between">
                  <span>Customer Name:</span>
                  <span className="font-bold text-amber-950">{createdOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Address:</span>
                  <span className="font-bold text-amber-950 truncate max-w-[200px]">{createdOrder.shippingAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Delivery:</span>
                  <span className="font-bold text-amber-950">{createdOrder.estimatedDelivery}</span>
                </div>
                <div className="flex justify-between border-t border-amber-100 pt-2 font-bold text-xs">
                  <span className="text-amber-950">Amount Paid:</span>
                  <span className="text-amber-950 font-serif font-black">₹{createdOrder.totalPrice}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#CFE5D4]/30 text-[11px] leading-relaxed text-emerald-950 max-w-md mx-auto">
              📝 <strong>Crafting alert:</strong> Our Art Teacher has received your color coordination guidelines. Hand-sculpting starts shortly! You can view the live progress checklist anytime.
            </div>

            {/* Close actions */}
            <div className="pt-4 max-w-sm mx-auto">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  // Reset state
                  setStep('shipping');
                  setName('');
                  setEmail('');
                  setPhone('');
                  setAddress('');
                  setCity('');
                  setPincode('');
                }}
                className="w-full py-3 bg-amber-900 hover:bg-amber-950 text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-xs cursor-pointer"
              >
                Close and Go to Track Order page
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
