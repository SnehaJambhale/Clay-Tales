/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Package,
  PlusCircle,
  Edit2,
  Trash2,
  ListOrdered,
  FileText,
  Star,
  CheckCircle,
  Coins,
  Heart,
  TrendingUp,
  Clock,
  Sparkles,
  User,
  ShieldAlert,
  Loader2,
  RefreshCw,
  QrCode
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Order, CustomRequest, Review, OrderStatus } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  customRequests: CustomRequest[];
  reviews: Review[];
  onAddProduct: (productData: Partial<Product>) => Promise<Product>;
  onEditProduct: (id: string, productData: Partial<Product>) => Promise<Product>;
  onDeleteProduct: (id: string) => Promise<boolean>;
  onUpdateOrderStatus: (id: string, status: OrderStatus, description: string) => Promise<Order>;
  onDeleteReview: (id: string) => Promise<boolean>;
  onFetchLatestData: () => void;
}

export default function AdminDashboardView({
  products,
  orders,
  customRequests,
  reviews,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onDeleteReview,
  onFetchLatestData,
}: AdminDashboardProps) {
  // Tabs: 'analytics' | 'catalog' | 'orders' | 'custom' | 'reviews' | 'qr-settings'
  const [activeSubTab, setActiveSubTab] = React.useState<'analytics' | 'catalog' | 'orders' | 'custom' | 'reviews' | 'qr-settings'>('analytics');

  // Payment settings state
  const [adminQrCode, setAdminQrCode] = React.useState('');
  const [savingQrCode, setSavingQrCode] = React.useState(false);
  const [uploadingQrCode, setUploadingQrCode] = React.useState(false);

  React.useEffect(() => {
    // Fetch QR Code on mount or on activeSubTab change to 'qr-settings'
    fetch('/api/settings/qr')
      .then((res) => res.json())
      .then((data) => {
        if (data.qrCodeUrl) {
          setAdminQrCode(data.qrCodeUrl);
        }
      })
      .catch((err) => console.error('Error fetching admin QR:', err));
  }, [activeSubTab]);

  // Product Form State
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);
  const [prodTitle, setProdTitle] = React.useState('');
  const [prodCategory, setProdCategory] = React.useState('Cute Animals');
  const [prodPrice, setProdPrice] = React.useState(299);
  const [prodStock, setProdStock] = React.useState(10);
  const [prodImage, setProdImage] = React.useState('');
  const [prodDesc, setProdDesc] = React.useState('');
  const [prodMaterials, setProdMaterials] = React.useState('');
  const [prodSize, setProdSize] = React.useState('3.0 cm x 3.0 cm');
  const [prodProcessing, setProdProcessing] = React.useState('3-5 business days');

  const [formIsLoading, setFormIsLoading] = React.useState(false);

  // Photo upload and inline price edit states
  const [uploadingImage, setUploadingImage] = React.useState(false);
  const [editingPriceId, setEditingPriceId] = React.useState<string | null>(null);
  const [tempPrice, setTempPrice] = React.useState<number>(0);
  const [selectedCatalogCategory, setSelectedCatalogCategory] = React.useState<string>('All');

  // Status updates states
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);
  const [newStatus, setNewStatus] = React.useState<OrderStatus>('Order Received');
  const [statusNote, setStatusNote] = React.useState('');
  const [statusIsUpdating, setStatusIsUpdating] = React.useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64String = reader.result as string;
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: base64String }),
        });
        const result = await res.json();
        if (res.ok && result.url) {
          setProdImage(result.url);
        } else {
          alert(result.error || 'Failed to upload photo.');
        }
      } catch (err) {
        console.error('Photo upload error:', err);
        alert('Photo upload failed.');
      } finally {
        setUploadingImage(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuickPriceSave = async (id: string) => {
    try {
      await onEditProduct(id, { price: tempPrice });
      setEditingPriceId(null);
      onFetchLatestData();
    } catch (err) {
      console.error('Error saving quick price:', err);
    }
  };

  const uniqueCategories = React.useMemo(() => {
    const cats = products.map((p) => p.category);
    return ['All', ...Array.from(new Set(cats))];
  }, [products]);

  const filteredProducts = React.useMemo(() => {
    if (selectedCatalogCategory === 'All') return products;
    return products.filter((p) => p.category === selectedCatalogCategory);
  }, [products, selectedCatalogCategory]);

  const resetProductForm = () => {
    setEditingProduct(null);
    setProdTitle('');
    setProdCategory('Cute Animals');
    setProdPrice(299);
    setProdStock(10);
    setProdImage('');
    setProdDesc('');
    setProdMaterials('');
    setProdSize('3.0 cm x 3.0 cm');
    setProdProcessing('3-5 business days');
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodTitle || !prodDesc) return;

    setFormIsLoading(true);
    const materialsArray = prodMaterials
      ? prodMaterials.split(',').map((m) => m.trim())
      : ['Polymer Clay', 'Glossy UV Resin'];

    const imageUrls = prodImage
      ? [prodImage]
      : ['https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=500&q=80'];

    const productPayload: Partial<Product> = {
      title: prodTitle,
      category: prodCategory,
      price: Number(prodPrice),
      stock: Number(prodStock),
      images: imageUrls,
      description: prodDesc,
      materials: materialsArray,
      size: prodSize,
      processingTime: prodProcessing,
    };

    try {
      if (editingProduct) {
        await onEditProduct(editingProduct.id, productPayload);
      } else {
        await onAddProduct(productPayload);
      }
      resetProductForm();
      onFetchLatestData();
    } catch (error) {
      console.error(error);
    } finally {
      setFormIsLoading(false);
    }
  };

  const handleStartEdit = (prod: Product) => {
    setEditingProduct(prod);
    setProdTitle(prod.title);
    setProdCategory(prod.category);
    setProdPrice(prod.price);
    setProdStock(prod.stock);
    setProdImage(prod.images[0]);
    setProdDesc(prod.description);
    setProdMaterials(prod.materials.join(', '));
    setProdSize(prod.size);
    setProdProcessing(prod.processingTime);
  };

  const handleDeleteProd = async (id: string) => {
    if (confirm('Are you sure you want to delete this unique clay creation from your catalog?')) {
      await onDeleteProduct(id);
      onFetchLatestData();
    }
  };

  const handleOrderStatusUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    setStatusIsUpdating(true);
    try {
      const updated = await onUpdateOrderStatus(selectedOrder.id, newStatus, statusNote);
      setSelectedOrder(null);
      setStatusNote('');
      onFetchLatestData();
    } catch (error) {
      console.error(error);
    } finally {
      setStatusIsUpdating(false);
    }
  };

  const handleUpdatePaymentStatus = async (id: string, paymentStatus: 'Paid' | 'Pending') => {
    try {
      const res = await fetch(`/api/orders/${id}/payment-status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus }),
      });
      if (res.ok) {
        onFetchLatestData();
      } else {
        alert('Failed to update payment status.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateQrCode = async (url: string) => {
    setSavingQrCode(true);
    try {
      const res = await fetch('/api/settings/qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qrCodeUrl: url }),
      });
      if (res.ok) {
        alert('UPI Payment QR Code updated successfully!');
      } else {
        alert('Failed to update QR Code.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingQrCode(false);
    }
  };

  const handleQrCodeLocalUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingQrCode(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64String = reader.result as string;
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: base64String }),
        });
        const data = await res.json();
        if (data.url) {
          setAdminQrCode(data.url);
          // Auto-save the uploaded QR Code!
          await fetch('/api/settings/qr', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ qrCodeUrl: data.url }),
          });
          alert('Uploaded & Saved QR Code successfully!');
        } else {
          alert('Upload failed');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setUploadingQrCode(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteReviewClick = async (id: string) => {
    if (confirm('Are you sure you want to remove this review?')) {
      await onDeleteReview(id);
      onFetchLatestData();
    }
  };

  // Calculating Analytics Metrics
  const totalSales = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const totalItemsSold = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0);
  const activeCustomSlots = customRequests.filter((r) => r.status !== 'Completed').length;
  const avgReviewRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : '5.0';

  // Categories distribution
  const getCategoryCount = (category: string) => {
    return products.filter((p) => p.category === category).length;
  };

  return (
    <div className="bg-[#FFF8F2] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Admin Header */}
        <div className="bg-white rounded-3xl border border-amber-100 p-6 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-900 rounded-2xl text-[#FFF8F2]">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-amber-950">
                Clay Tales Creator Studio
              </h2>
              <p className="text-xs text-amber-700/80 uppercase font-bold tracking-widest">
                Art Teacher Administrative Desk
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onFetchLatestData}
              className="p-2.5 rounded-xl border border-amber-200 hover:bg-amber-50 text-amber-900 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
              title="Sync Server Database"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Sync Data
            </button>
            <span className="text-xs font-bold text-amber-950 bg-[#CFE5D4] border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1">
              🟢 Live Database Operational
            </span>
          </div>
        </div>

        {/* Dashboard sub navigation */}
        <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
          {[
            { id: 'analytics', label: 'Overview & Reports', icon: TrendingUp },
            { id: 'catalog', label: 'Manage Catalog', icon: Package },
            { id: 'orders', label: 'E-commerce Orders', icon: ListOrdered },
            { id: 'custom', label: 'Custom Slots', icon: FileText },
            { id: 'reviews', label: 'Mod Reviews', icon: Star },
            { id: 'qr-settings', label: 'QR & Payments', icon: QrCode },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`px-4 py-3 rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                    : 'bg-white text-amber-800 border-amber-100 hover:bg-amber-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* SUB TAB CONTROLS */}

        {/* 1. OVERVIEW & REPORTS */}
        {activeSubTab === 'analytics' && (
          <div className="space-y-6">
            {/* Bento Grid Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-3xl border border-amber-100 p-6 flex items-center gap-4 shadow-3xs">
                <div className="p-3 bg-[#CFE5D4] rounded-2xl text-emerald-950">
                  <Coins className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-amber-700/60">Total Earnings</div>
                  <h4 className="font-serif text-2xl font-black text-amber-950">₹{totalSales}</h4>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-amber-100 p-6 flex items-center gap-4 shadow-3xs">
                <div className="p-3 bg-[#F7D6E0] rounded-2xl text-pink-950">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-amber-700/60">Keychains Sold</div>
                  <h4 className="font-serif text-2xl font-black text-amber-950">{totalItemsSold} pcs</h4>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-amber-100 p-6 flex items-center gap-4 shadow-3xs">
                <div className="p-3 bg-[#DDD6FE] rounded-2xl text-indigo-950">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-amber-700/60">Active Custom Slots</div>
                  <h4 className="font-serif text-2xl font-black text-amber-950">{activeCustomSlots} slots</h4>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-amber-100 p-6 flex items-center gap-4 shadow-3xs">
                <div className="p-3 bg-[#FFF8F2] rounded-2xl text-amber-950 border border-amber-200">
                  <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-amber-700/60">Avg Rating</div>
                  <h4 className="font-serif text-2xl font-black text-amber-950">{avgReviewRating} / 5.0</h4>
                </div>
              </div>
            </div>

            {/* Visual Charts section (Custom Tailwind layout) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Category distribution report */}
              <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm space-y-4">
                <h4 className="font-serif text-base font-bold text-amber-950">Catalog Distribution</h4>
                <div className="space-y-3 pt-2">
                  {[
                    'Cute Animals',
                    'Food Miniatures',
                    'Cartoon Characters',
                    'Personalized Name Keychains',
                    'Couple Keychains',
                    'Festival Collection',
                  ].map((category) => {
                    const count = getCategoryCount(category);
                    const percentage = products.length > 0 ? (count / products.length) * 100 : 0;
                    return (
                      <div key={category} className="space-y-1">
                        <div className="flex justify-between items-center text-xs font-semibold text-amber-900">
                          <span>{category}</span>
                          <span className="font-bold">{count} keychains ({percentage.toFixed(0)}%)</span>
                        </div>
                        <div className="h-2 bg-amber-50 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-950 rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Status Reports */}
              <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm space-y-4">
                <h4 className="font-serif text-base font-bold text-amber-950 font-bold">Recent Order Queues</h4>
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 text-xs">
                  {orders.slice(0, 5).map((o) => (
                    <div key={o.id} className="p-3 bg-[#FFF8F2] border border-amber-100 rounded-xl flex justify-between items-center gap-3">
                      <div>
                        <span className="font-serif font-black text-amber-950">{o.id}</span>
                        <div className="text-amber-750 font-semibold">{o.customerName}</div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F7D6E0] text-pink-950">
                        {o.status}
                      </span>
                    </div>
                  ))}
                  {orders.length === 0 && (
                    <div className="text-center py-10 text-amber-600 font-medium">No orders in queue yet.</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. MANAGE CATALOG */}
        {activeSubTab === 'catalog' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Catalog Add/Edit Form */}
            <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm space-y-5 h-fit">
              <h3 className="font-serif text-lg font-bold text-amber-950 border-b border-amber-50 pb-3 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-amber-950" />
                {editingProduct ? 'Edit Clay Creation' : 'Add New Clay Keychain'}
              </h3>

              <form onSubmit={handleProductSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-amber-950">Keychain Title *</label>
                  <input
                    type="text"
                    required
                    value={prodTitle}
                    onChange={(e) => setProdTitle(e.target.value)}
                    placeholder="Chubby Peach Piglet Keychain"
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4.5 py-2.5 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-amber-950">Category</label>
                    <select
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value)}
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-3 py-2.5 text-amber-950 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
                    >
                      <option value="Cute Animals">Cute Animals</option>
                      <option value="Food Miniatures">Food Miniatures</option>
                      <option value="Cartoon Characters">Cartoon Characters</option>
                      <option value="Personalized Name Keychains">Personalized Names</option>
                      <option value="Couple Keychains">Couple Keychains</option>
                      <option value="Custom Gifts">Custom Gifts</option>
                      <option value="Festival Collection">Festival Collection</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-amber-950">Price (INR) *</label>
                    <input
                      type="number"
                      required
                      value={prodPrice}
                      onChange={(e) => setProdPrice(Number(e.target.value))}
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4.5 py-2.5 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-amber-950">Stock Available</label>
                    <input
                      type="number"
                      required
                      value={prodStock}
                      onChange={(e) => setProdStock(Number(e.target.value))}
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4.5 py-2.5 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-amber-950">Dimensions / Size</label>
                    <input
                      type="text"
                      required
                      value={prodSize}
                      onChange={(e) => setProdSize(e.target.value)}
                      className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4.5 py-2.5 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-amber-950">Processing Duration</label>
                  <input
                    type="text"
                    required
                    value={prodProcessing}
                    onChange={(e) => setProdProcessing(e.target.value)}
                    placeholder="3-5 business days"
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4.5 py-2.5 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-amber-950">Materials (Comma Separated)</label>
                  <input
                    type="text"
                    value={prodMaterials}
                    onChange={(e) => setProdMaterials(e.target.value)}
                    placeholder="Polymer Clay, Acrylic Paints, UV Resin, Glitter"
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4.5 py-2.5 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="font-bold text-amber-950">Product Photo</label>
                    <span className="text-[10px] text-amber-700 font-semibold">Upload Local file or URL</span>
                  </div>
                  
                  {/* Local upload section */}
                  <div className="border border-dashed border-amber-200 rounded-xl p-3 bg-[#FFF8F2]/30 text-center space-y-1 hover:bg-[#FFF8F2]/75 transition-all">
                    <span className="text-[10px] text-amber-850 font-bold block">
                      {uploadingImage ? '⏳ Processing Upload...' : '📁 Select Local Image File'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      disabled={uploadingImage}
                      className="text-[10px] text-amber-800 bg-white border border-amber-100 rounded-lg p-1 w-full text-center cursor-pointer"
                    />
                  </div>

                  {/* Manual image URL */}
                  <input
                    type="text"
                    value={prodImage}
                    onChange={(e) => setProdImage(e.target.value)}
                    placeholder="Or paste an online https:// Image URL..."
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4.5 py-2.5 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />

                  {prodImage && (
                    <div className="flex items-center gap-2 mt-1 bg-[#FFF8F2] p-2 rounded-xl border border-amber-100">
                      <div className="w-12 h-12 rounded-lg border border-amber-200 overflow-hidden bg-white shrink-0">
                        <img src={prodImage} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                      <div className="text-[10px] text-amber-900 truncate">
                        <strong>Active Path:</strong> <span className="font-mono">{prodImage}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-amber-950">Cozy Product Story & Description *</label>
                  <textarea
                    required
                    value={prodDesc}
                    onChange={(e) => setProdDesc(e.target.value)}
                    placeholder="Detail the hand-painted smiles and sculpting context..."
                    rows={4}
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl p-4 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                  />
                </div>

                <div className="flex gap-2.5 pt-3 border-t border-amber-50">
                  {editingProduct && (
                    <button
                      type="button"
                      onClick={resetProductForm}
                      className="px-4 py-3 rounded-xl border border-amber-200 text-amber-950 font-bold transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={formIsLoading}
                    className="flex-grow py-3 rounded-xl bg-amber-950 hover:bg-amber-900 text-white font-bold uppercase tracking-wider cursor-pointer"
                  >
                    {formIsLoading ? 'Saving...' : editingProduct ? 'Apply Catalog Edit' : 'Add Creation to Shop'}
                  </button>
                </div>
              </form>
            </div>

            {/* Catalog list */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-amber-100 p-6 shadow-sm overflow-x-auto space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-amber-50 pb-4 gap-2">
                <h3 className="font-serif text-lg font-bold text-amber-950">
                  Shop Catalog Table ({filteredProducts.length} items)
                </h3>
                <span className="text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full font-medium">
                  {products.length} total creations registered
                </span>
              </div>

              {/* Category Explorer list */}
              <div className="bg-[#FFF8F2]/60 p-4 rounded-2xl border border-amber-100/50">
                <span className="text-[10px] font-extrabold text-amber-900 uppercase tracking-widest block mb-2.5">
                  📁 Category Registry & Quick Filtering
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueCategories.map((cat) => {
                    const count = cat === 'All'
                      ? products.length
                      : products.filter(p => p.category === cat).length;
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCatalogCategory(cat)}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                          selectedCatalogCategory === cat
                            ? 'bg-amber-950 text-[#FFF8F2] shadow-sm'
                            : 'bg-white border border-amber-100/80 text-amber-900 hover:bg-amber-50'
                        }`}
                      >
                        {cat} <span className="opacity-60">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <table className="w-full text-left text-xs text-amber-900 leading-normal border-collapse">
                <thead>
                  <tr className="border-b border-amber-100 font-bold uppercase text-[9px] tracking-widest text-amber-600/70">
                    <th className="py-3 px-2">Preview</th>
                    <th className="py-3 px-2">Title</th>
                    <th className="py-3 px-2">Category</th>
                    <th className="py-3 px-2 text-right">Price</th>
                    <th className="py-3 px-2 text-center">Stock</th>
                    <th className="py-3 px-2 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="border-b border-amber-50 hover:bg-amber-50/20 transition-all">
                      <td className="py-3 px-2 shrink-0">
                        <img
                          src={p.images[0]}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-lg object-cover border border-amber-100"
                        />
                      </td>
                      <td className="py-3 px-2 font-bold text-amber-950 font-serif text-[13px]">{p.title}</td>
                      <td className="py-3 px-2 text-[10px] uppercase font-bold text-amber-850">{p.category}</td>
                      
                      {/* Price Cell - Set Price Inline */}
                      <td className="py-3 px-2 text-right">
                        {editingPriceId === p.id ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <span className="text-amber-800 text-[10px] font-bold">₹</span>
                            <input
                              type="number"
                              value={tempPrice}
                              onChange={(e) => setTempPrice(Number(e.target.value))}
                              className="w-16 bg-[#FFF8F2] border border-amber-250 rounded-lg p-1 text-right text-xs text-amber-950 font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                            />
                            <button
                              onClick={() => handleQuickPriceSave(p.id)}
                              className="p-1 text-emerald-700 hover:bg-emerald-50 rounded cursor-pointer font-bold text-xs"
                              title="Save Price"
                            >
                              ✓
                            </button>
                            <button
                              onClick={() => setEditingPriceId(null)}
                              className="p-1 text-rose-700 hover:bg-rose-50 rounded cursor-pointer font-bold text-xs"
                              title="Cancel"
                            >
                              ✗
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-1.5 group">
                            <span className="font-bold text-amber-950">₹{p.price}</span>
                            <button
                              onClick={() => {
                                setEditingPriceId(p.id);
                                setTempPrice(p.price);
                              }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-amber-800 bg-amber-50 hover:bg-amber-100 px-1.5 py-0.5 rounded cursor-pointer font-bold"
                              title="Quick price edit"
                            >
                              Set Price
                            </button>
                          </div>
                        )}
                      </td>

                      <td className="py-3 px-2 text-center">
                        <span className={`font-bold px-2 py-0.5 rounded-md ${p.stock < 5 ? 'bg-red-50 text-red-700 font-bold' : 'text-emerald-950 bg-emerald-50'}`}>
                          {p.stock}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handleStartEdit(p)}
                            className="p-1.5 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-900 transition-all cursor-pointer"
                            title="Edit specs"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProd(p.id)}
                            className="p-1.5 rounded-md bg-red-50 hover:bg-red-100 text-red-700 transition-all cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-amber-600/60 font-medium">
                        No creations registered under this category category.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. MANAGE ORDERS */}
        {activeSubTab === 'orders' && (
          <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm overflow-x-auto space-y-6">
            <h3 className="font-serif text-lg font-bold text-amber-950 border-b border-amber-50 pb-4">
              All Orders Desk ({orders.length} orders)
            </h3>

            <table className="w-full text-left text-xs text-amber-900 border-collapse">
              <thead>
                <tr className="border-b border-amber-100 font-bold uppercase text-[9px] tracking-widest text-amber-600/70">
                  <th className="py-3 px-2">Order ID</th>
                  <th className="py-3 px-2">Customer</th>
                  <th className="py-3 px-2">Purchased Items</th>
                  <th className="py-3 px-2 text-right">Price</th>
                  <th className="py-3 px-2">Payment Details</th>
                  <th className="py-3 px-2 text-center">Active Status</th>
                  <th className="py-3 px-2 text-center">Configure Tracker</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-amber-50 hover:bg-amber-50/20 transition-all">
                    <td className="py-3 px-2 font-bold font-serif text-amber-950">{o.id}</td>
                    <td className="py-3 px-2">
                      <div className="font-bold text-amber-950">{o.customerName}</div>
                      <div className="text-[10px] text-amber-600/80 font-semibold">{o.customerPhone}</div>
                    </td>
                    <td className="py-3 px-2 max-w-[200px] truncate font-medium">
                      {o.items.map((i) => `${i.title} (${i.quantity})`).join(', ')}
                    </td>
                    <td className="py-3 px-2 text-right font-serif font-black text-amber-950">₹{o.totalPrice}</td>
                    <td className="py-3 px-2">
                      <div className="space-y-1">
                        <div className="text-[10px] font-mono text-amber-900 leading-normal max-w-[180px] break-words">
                          {o.paymentMethod || 'UPI Payment'}
                        </div>
                        <div className="flex items-center gap-1.5">
                          {o.paymentStatus === 'Paid' ? (
                            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 font-extrabold text-[9px] uppercase tracking-wider">
                              Paid
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-950 font-extrabold text-[9px] uppercase tracking-wider">
                              Pending Verification
                            </span>
                          )}
                          {o.paymentStatus !== 'Paid' && (
                            <button
                              type="button"
                              onClick={() => handleUpdatePaymentStatus(o.id, 'Paid')}
                              className="px-1.5 py-0.5 rounded bg-amber-900 hover:bg-amber-950 text-white font-extrabold text-[8px] uppercase cursor-pointer"
                            >
                              Approve
                            </button>
                          )}
                          {o.paymentStatus === 'Paid' && (
                            <button
                              type="button"
                              onClick={() => handleUpdatePaymentStatus(o.id, 'Pending')}
                              className="px-1.5 py-0.5 rounded bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-[8px] uppercase cursor-pointer"
                            >
                              Revoke
                            </button>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-center">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-pink-50 text-pink-950 border border-pink-100">
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex justify-center">
                        <button
                          onClick={() => {
                            setSelectedOrder(o);
                            setNewStatus(o.status);
                            setStatusNote('');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-amber-900 text-[#FFF8F2] hover:bg-amber-950 text-[10px] font-bold uppercase cursor-pointer"
                        >
                          Modify Status
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Order Tracker Modal form */}
            <AnimatePresence>
              {selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  {/* Backdrop */}
                  <div onClick={() => setSelectedOrder(null)} className="fixed inset-0 bg-amber-950/40 backdrop-blur-xs cursor-pointer" />

                  {/* Form block */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl border border-amber-100 max-w-md w-full p-6 relative z-10 shadow-2xl space-y-4"
                  >
                    <div className="flex justify-between items-start border-b border-amber-50 pb-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-amber-600">Track Config Desk</span>
                        <h4 className="font-serif text-base font-black text-amber-950">Update order {selectedOrder.id}</h4>
                      </div>
                      <button onClick={() => setSelectedOrder(null)} className="p-1 rounded-full hover:bg-amber-100">✕</button>
                    </div>

                    <form onSubmit={handleOrderStatusUpdate} className="space-y-4 text-xs">
                      <div className="space-y-1.5">
                        <label className="font-bold text-amber-950">New Status Stage</label>
                        <select
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                          className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-3 py-2.5 text-amber-950 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
                        >
                          <option value="Order Received">1. Order Received</option>
                          <option value="Designing">2. Designing Colorways</option>
                          <option value="Sculpting">3. Sculpting and Baking</option>
                          <option value="Painting">4. Hand Painting details</option>
                          <option value="UV Resin Coating">5. UV Resin Curing</option>
                          <option value="Quality Check">6. Stress & Quality check</option>
                          <option value="Packing">7. Gift Wrapping & Packing</option>
                          <option value="Shipped">8. Dispatched/Shipped</option>
                          <option value="Delivered">9. Delivered Successfully</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-bold text-amber-950">Tracker Description update notes *</label>
                        <textarea
                          required
                          value={statusNote}
                          onChange={(e) => setStatusNote(e.target.value)}
                          placeholder="Provide custom updates e.g., 'Finished the pink rose details and placed in UV curing cabinet!'"
                          rows={3}
                          className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl p-3 text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-normal"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={statusIsUpdating}
                        className="w-full py-3 rounded-xl bg-amber-950 hover:bg-amber-900 text-white font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                      >
                        {statusIsUpdating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        Apply Milestone Status
                      </button>
                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* 4. CUSTOM REQUEST SLOTS */}
        {activeSubTab === 'custom' && (
          <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm space-y-6">
            <h3 className="font-serif text-lg font-bold text-amber-950 border-b border-amber-50 pb-4">
              Custom Craft Proposals ({customRequests.length} requests)
            </h3>

            <div className="space-y-6">
              {customRequests.map((req) => (
                <div key={req.id} className="p-5 border border-amber-150 rounded-2xl bg-amber-50/10 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-amber-50 pb-3">
                    <div>
                      <span className="text-[10px] text-amber-500 uppercase font-bold">Proposal {req.id}</span>
                      <h4 className="font-serif text-base font-bold text-amber-950">Request from {req.name}</h4>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-950">
                      {req.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-amber-900">
                    <div className="space-y-2 leading-relaxed">
                      <div>
                        <strong>Contacts:</strong> {req.email} • {req.phone || 'No Phone'}
                      </div>
                      <div>
                        <strong>Requested Delivery:</strong> {req.preferredDate || 'Asap'}
                      </div>
                      <div>
                        <strong>Required Qty:</strong> {req.quantity} pcs
                      </div>
                      <div className="bg-white p-3 border border-amber-100 rounded-xl">
                        <strong className="block text-amber-950 mb-1">Custom Idea Details:</strong>
                        "{req.description}"
                      </div>
                    </div>

                    {/* Gemini AI Suggestions breakdown */}
                    {req.aiAnalysis && (
                      <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100/50 space-y-1.5 leading-relaxed text-amber-950 text-[11px]">
                        <h5 className="font-bold flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
                          Gemini Crafting Blueprint
                        </h5>
                        <p className="whitespace-pre-wrap italic bg-white/70 p-3 rounded-lg border border-emerald-100/50">
                          {req.aiAnalysis}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {customRequests.length === 0 && (
                <div className="text-center py-12 text-amber-600 font-medium">No custom slot requests filed.</div>
              )}
            </div>
          </div>
        )}

        {/* 5. MODERATE REVIEWS */}
        {activeSubTab === 'reviews' && (
          <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm overflow-x-auto">
            <h3 className="font-serif text-lg font-bold text-amber-950 border-b border-amber-50 pb-4 mb-4">
              Moderate Reviews Desk ({reviews.length} reviews)
            </h3>

            <table className="w-full text-left text-xs text-amber-900 border-collapse">
              <thead>
                <tr className="border-b border-amber-100 font-bold uppercase text-[9px] tracking-widest text-amber-600/70">
                  <th className="py-3 px-2">Author</th>
                  <th className="py-3 px-2">Keychain ID</th>
                  <th className="py-3 px-2 text-center">Rating</th>
                  <th className="py-3 px-2">Review Content</th>
                  <th className="py-3 px-2 text-center">Approved Status</th>
                  <th className="py-3 px-2 text-center">Mod Action</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((rev) => (
                  <tr key={rev.id} className="border-b border-amber-50 hover:bg-amber-50/20 transition-all">
                    <td className="py-3 px-2 font-bold text-amber-950">{rev.customerName}</td>
                    <td className="py-3 px-2 text-amber-650 font-serif font-black uppercase">{rev.productId}</td>
                    <td className="py-3 px-2 text-center text-amber-500 font-bold flex items-center justify-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      {rev.rating}
                    </td>
                    <td className="py-3 px-2 max-w-[250px] truncate italic">"{rev.comment}"</td>
                    <td className="py-3 px-2 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${rev.isApproved ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-950'}`}>
                        {rev.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleDeleteReviewClick(rev.id)}
                          className="p-1.5 rounded-md bg-red-50 hover:bg-red-100 text-red-700 transition-all cursor-pointer"
                          title="Delete review"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 6. UPI QR CODE SETTINGS */}
        {activeSubTab === 'qr-settings' && (
          <div className="bg-white rounded-3xl border border-amber-100 p-6 shadow-sm space-y-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-950">UPI QR Code Settings</h3>
              <p className="text-xs text-amber-700/80 mt-1">
                Upload your business UPI QR code image or supply an image URL. Customers scanning this QR will submit payments directly to your account.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Left Column: Form Controls */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-950 block">Upload New QR Code Image File</label>
                  <div className="border-2 border-dashed border-amber-200 rounded-2xl p-6 bg-amber-50/20 text-center space-y-2 hover:bg-amber-50/50 transition-all relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleQrCodeLocalUpload}
                      disabled={uploadingQrCode}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center">
                      <QrCode className="w-8 h-8 text-amber-900 mb-2" />
                      <span className="text-xs font-bold text-amber-950">
                        {uploadingQrCode ? '⏳ Processing Upload...' : 'Click to Upload Local QR Code File'}
                      </span>
                      <span className="text-[10px] text-amber-700">Supports JPEG, PNG, WEBP</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-amber-950 block">Or Paste QR Code Image URL</label>
                  <input
                    type="text"
                    value={adminQrCode}
                    onChange={(e) => setAdminQrCode(e.target.value)}
                    placeholder="https://example.com/my-upi-qr.png"
                    className="w-full bg-[#FFF8F2] border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <button
                  type="button"
                  disabled={savingQrCode}
                  onClick={() => handleUpdateQrCode(adminQrCode)}
                  className="w-full py-3 rounded-xl bg-amber-900 hover:bg-amber-950 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {savingQrCode ? 'Saving QR Code...' : 'Save QR Code URL'}
                </button>
              </div>

              {/* Right Column: Live QR Preview */}
              <div className="bg-[#FFF8F2] border border-amber-100 rounded-3xl p-6 flex flex-col items-center text-center space-y-4">
                <span className="text-[10px] font-extrabold text-amber-950 uppercase tracking-widest">
                  Live Checkout Preview
                </span>
                
                <div className="bg-white p-4 border border-amber-200 rounded-2xl shadow-xs">
                  {adminQrCode ? (
                    <div className="w-48 h-48 flex items-center justify-center overflow-hidden bg-amber-50 rounded-lg">
                      <img
                        src={adminQrCode}
                        alt="QR Code Preview"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-48 h-48 border-4 border-amber-950 bg-amber-50 flex items-center justify-center relative">
                      <div className="absolute top-2 left-2 w-6 h-6 bg-amber-950"></div>
                      <div className="absolute top-2 right-2 w-6 h-6 bg-amber-950"></div>
                      <div className="absolute bottom-2 left-2 w-6 h-6 bg-amber-950"></div>
                      <span className="font-serif text-xs font-extrabold text-amber-900 z-10 bg-white px-2 py-1 rounded-md border border-amber-200">
                        Clay Tales
                      </span>
                      <span className="text-amber-800/40 text-[10px] leading-tight text-center max-w-[100px]">
                        Upload code to preview checkout scanner
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-xs text-amber-900 leading-relaxed max-w-sm">
                  <strong>Active QR Path:</strong>
                  <div className="bg-white px-3 py-1.5 rounded-lg border border-amber-100 font-mono text-[10px] text-amber-850 break-all mt-1">
                    {adminQrCode || 'Fallback (Default Simulated QR Code)'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
