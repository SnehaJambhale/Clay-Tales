/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ShopView from './components/ShopView';
import PortfolioView from './components/PortfolioView';
import CustomOrderView from './components/CustomOrderView';
import OrderTrackerView from './components/OrderTrackerView';
import CustomerReviewsView from './components/CustomerReviewsView';
import AboutMeView from './components/AboutMeView';
import FAQView from './components/FAQView';
import ContactView from './components/ContactView';
import AdminDashboardView from './components/AdminDashboardView';

import LoginModal from './components/LoginModal';
import CheckoutModal from './components/CheckoutModal';

import { Product, Order, CustomRequest, Review, FAQItem, OrderItem, OrderStatus } from './types';
import { ShoppingBag, Heart, Sparkles, Check, AlertCircle, X, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Global States
  const [activeTab, setActiveTab] = useState<string>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customRequests, setCustomRequests] = useState<CustomRequest[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);

  // Cart & Wishlist States
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Filtering helpers for HomePage Jumps
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Modal Triggers
  const [currentUser, setCurrentUser] = useState<{ name: string; role: 'admin' | 'customer' } | null>(() => {
    try {
      const saved = localStorage.getItem('claytales_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCartSliderOpen, setIsCartSliderOpen] = useState(false);

  // Status Alerts
  const [alerts, setAlerts] = useState<{ id: string; text: string; type: 'success' | 'info' }[]>([]);

  // Fetch initial collections
  const fetchAllData = async () => {
    try {
      const [pRes, oRes, cRes, rRes, fRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/orders'),
        fetch('/api/custom-requests'),
        fetch('/api/reviews'),
        fetch('/api/faqs'),
      ]);

      const [pData, oData, cData, rData, fData] = await Promise.all([
        pRes.json(),
        oRes.json(),
        cRes.json(),
        rRes.json(),
        fRes.json(),
      ]);

      setProducts(pData);
      setOrders(oData);
      setCustomRequests(cData);
      setReviews(rData);
      setFaqs(fData);
    } catch (err) {
      console.error('Error fetching data from server:', err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Alert system helper
  const triggerAlert = (text: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString();
    setAlerts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    }, 3000);
  };

  // Cart Management
  const handleAddToCart = (product: Product, quantity = 1, giftWrap = false, wrapMessage = '') => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        triggerAlert(`Updated quantity for ${product.title}!`);
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      triggerAlert(`Added ${product.title} to shopping bag!`);
      return [
        ...prev,
        {
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.images[0],
          quantity,
          giftWrap,
          wrapMessage,
        },
      ];
    });
  };

  const handleUpdateCartQty = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    triggerAlert('Removed item from shopping bag.', 'info');
  };

  // Wishlist Management
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const prod = products.find((p) => p.id === productId);
      const label = prod ? prod.title : 'Keychain';

      if (exists) {
        triggerAlert(`Removed ${label} from your wishlist.`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        triggerAlert(`Added ${label} to your wishlist! ❤️`);
        return [...prev, productId];
      }
    });
  };

  // Order Search Tracker bridge
  const handleSearchOrder = async (orderId: string): Promise<Order | null> => {
    try {
      const res = await fetch(`/api/orders/track/${orderId}`);
      if (res.ok) {
        return await res.json();
      }
      return null;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  // Custom specification submission
  const handleCustomOrderSubmit = async (requestData: Partial<CustomRequest>): Promise<CustomRequest> => {
    const res = await fetch('/api/custom-requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestData),
    });
    const saved = await res.json();
    setCustomRequests((prev) => [saved, ...prev]);
    return saved;
  };

  // Checkout complete processor
  const handleCheckoutComplete = async (orderData: Partial<Order>): Promise<Order> => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    const order = await res.json();
    setOrders((prev) => [order, ...prev]);
    setCart([]); // Clear cart
    return order;
  };

  // Review submission processor
  const handleReviewSubmit = async (reviewData: Partial<Review>): Promise<Review> => {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewData),
    });
    const review = await res.json();
    setReviews((prev) => [review, ...prev]);
    return review;
  };

  // Admin CRUD hooks
  const handleAdminAddProduct = async (productData: Partial<Product>): Promise<Product> => {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    return await res.json();
  };

  const handleAdminEditProduct = async (id: string, productData: Partial<Product>): Promise<Product> => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    return await res.json();
  };

  const handleAdminDeleteProduct = async (id: string): Promise<boolean> => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
    });
    return res.ok;
  };

  const handleAdminUpdateOrderStatus = async (id: string, status: OrderStatus, description: string): Promise<Order> => {
    const res = await fetch(`/api/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, description }),
    });
    return await res.json();
  };

  const handleAdminDeleteReview = async (id: string): Promise<boolean> => {
    const res = await fetch(`/api/reviews/${id}`, {
      method: 'DELETE',
    });
    return res.ok;
  };

  // Total cart calculations
  const cartTotalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="bg-[#FFF8F2] min-h-screen flex flex-col font-sans select-none antialiased">
      
      {/* 1. TOP RESPONSIVE NAVIGATION */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
        setIsCartOpen={setIsCartSliderOpen}
        wishlist={wishlist}
        user={currentUser}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          localStorage.removeItem('claytales_user');
          setActiveTab('home');
          triggerAlert('Logged out successfully.', 'info');
        }}
      />

      {/* 2. DYNAMIC MAIN VIEW */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomePage
            products={products}
            setActiveTab={setActiveTab}
            setSearchQuery={setSearchQuery}
            setSelectedCategory={setSelectedCategory}
            onViewProductDetail={(p) => {
              setSearchQuery(p.title);
              setSelectedCategory('All');
              setActiveTab('shop');
            }}
          />
        )}

        {activeTab === 'shop' && (
          <ShopView
            products={products}
            cart={cart}
            wishlist={wishlist}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        )}

        {activeTab === 'portfolio' && (
          <PortfolioView
            products={products}
            setActiveTab={setActiveTab}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activeTab === 'custom' && (
          <CustomOrderView onSubmitCustomRequest={handleCustomOrderSubmit} />
        )}

        {activeTab === 'track' && (
          <OrderTrackerView onSearchOrder={handleSearchOrder} />
        )}

        {activeTab === 'reviews' && (
          <CustomerReviewsView
            reviews={reviews}
            products={products}
            onSubmitReview={handleReviewSubmit}
          />
        )}

        {activeTab === 'faq' && (
          <FAQView faqs={faqs} />
        )}

        {activeTab === 'about' && (
          <AboutMeView />
        )}

        {activeTab === 'contact' && (
          <ContactView />
        )}

        {activeTab === 'admin' && currentUser?.role === 'admin' && (
          <AdminDashboardView
            products={products}
            orders={orders}
            customRequests={customRequests}
            reviews={reviews}
            onAddProduct={handleAdminAddProduct}
            onEditProduct={handleAdminEditProduct}
            onDeleteProduct={handleAdminDeleteProduct}
            onUpdateOrderStatus={handleAdminUpdateOrderStatus}
            onDeleteReview={handleAdminDeleteReview}
            onFetchLatestData={fetchAllData}
          />
        )}
      </main>

      {/* 3. COZY FOOTER */}
      <Footer setActiveTab={setActiveTab} />

      {/* 4. FLOATING SHOPPING BAG SLIDER */}
      <AnimatePresence>
        {isCartSliderOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartSliderOpen(false)}
              className="absolute inset-0 bg-amber-950/40 backdrop-blur-xs cursor-pointer"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-screen max-w-md bg-[#FFF8F2] border-l border-[#5D4037]/10 flex flex-col justify-between shadow-2xl p-6"
              >
                {/* Header */}
                <div className="flex justify-between items-center border-b border-[#5D4037]/10 pb-4">
                  <h3 className="font-serif text-lg font-bold text-[#5D4037] flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#5D4037]/80" />
                    Your Shopping Bag
                  </h3>
                  <button
                    onClick={() => setIsCartSliderOpen(false)}
                    className="p-1.5 rounded-full hover:bg-[#5D4037]/5 text-[#5D4037] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Items */}
                <div className="flex-grow overflow-y-auto py-4 space-y-4">
                  {cart.map((item) => (
                    <div key={item.productId} className="flex gap-4 p-4 bg-white border border-[#5D4037]/10 rounded-2xl">
                      <img
                        src={item.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-xl object-cover border border-[#5D4037]/10 shrink-0"
                      />
                      <div className="flex-grow min-w-0 space-y-1">
                        <h4 className="font-serif text-xs sm:text-sm font-bold text-[#5D4037] truncate">{item.title}</h4>
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-[#5D4037]/80 font-serif">₹{item.price} each</span>
                          {/* Qty selectors */}
                          <div className="flex items-center gap-1.5 bg-[#FFF8F2] border border-[#5D4037]/15 rounded-lg p-0.5">
                            <button
                              onClick={() => handleUpdateCartQty(item.productId, item.quantity - 1)}
                              className="w-5 h-5 flex items-center justify-center font-bold text-[#5D4037]"
                            >
                              -
                            </button>
                            <span className="w-4 text-center font-bold text-[10px] text-[#5D4037]">{item.quantity}</span>
                            <button
                              onClick={() => handleUpdateCartQty(item.productId, item.quantity + 1)}
                              className="w-5 h-5 flex items-center justify-center font-bold text-[#5D4037]"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {item.giftWrap && (
                          <div className="text-[10px] bg-[#F7D6E0]/20 border border-[#F7D6E0]/50 rounded-lg p-1.5 text-[#5D4037]">
                            🎁 <strong>Giftwrap:</strong> "{item.wrapMessage}"
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.productId)}
                        className="text-red-700 font-bold hover:scale-105 self-start p-1"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  ))}

                  {cart.length === 0 && (
                    <div className="text-center py-20 text-[#5D4037]/60 space-y-2">
                      <ShoppingBag className="w-12 h-12 text-[#5D4037]/20 mx-auto" />
                      <p className="text-xs font-semibold uppercase tracking-[0.15em]">Your bag is empty</p>
                      <button
                        onClick={() => {
                          setIsCartSliderOpen(false);
                          setActiveTab('shop');
                        }}
                        className="text-xs font-bold text-[#5D4037] underline uppercase tracking-widest"
                      >
                        Go Shop Miniatures
                      </button>
                    </div>
                  )}
                </div>

                {/* Footer specs & checkout actions */}
                {cart.length > 0 && (
                  <div className="border-t border-[#5D4037]/10 pt-4 space-y-4">
                    <div className="flex justify-between items-center font-serif text-base font-bold text-[#5D4037]">
                      <span>Subtotal amount:</span>
                      <span>₹{cartTotalAmount}</span>
                    </div>

                    <button
                      onClick={() => {
                        setIsCartSliderOpen(false);
                        setIsCheckoutOpen(true);
                      }}
                      className="w-full py-3.5 bg-[#5D4037] hover:bg-[#5D4037]/90 text-[#FFF8F2] font-bold uppercase tracking-[0.2em] text-[10px] rounded-full transition-colors shadow-sm cursor-pointer text-center"
                    >
                      Process Checkout
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. INTERACTIVE PORTALS MODALS */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          localStorage.setItem('claytales_user', JSON.stringify(user));
          triggerAlert(`Welcome back, ${user.name}!`);
          if (user.role === 'admin') {
            setActiveTab('admin');
          }
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        totalPrice={cartTotalAmount}
        onCheckoutComplete={handleCheckoutComplete}
      />

      {/* 6. CORNER ACTIONABLE TOASTS SYSTEM */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 pointer-events-none max-w-sm w-full">
        <AnimatePresence>
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-4 rounded-2xl border shadow-xl flex items-start gap-2.5 text-xs text-amber-950 leading-relaxed pointer-events-auto ${
                alert.type === 'success'
                  ? 'bg-[#CFE5D4] border-emerald-300 text-emerald-950'
                  : 'bg-white border-amber-200'
              }`}
            >
              {alert.type === 'success' ? (
                <Check className="w-4 h-4 bg-emerald-700 text-white rounded-full p-0.5 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4.5 h-4.5 text-amber-800 shrink-0 mt-0.5" />
              )}
              <p className="font-semibold">{alert.text}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
