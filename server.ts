/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  initialProducts,
  initialReviews,
  initialOrders,
  initialCustomRequests,
  initialFAQs,
} from './src/initialData.js';
import { Product, Order, CustomRequest, Review, OrderStatus, User } from './src/types';

// Path for local storage
const STORE_PATH = path.join(process.cwd(), 'src', 'data_store.json');

// Interface for DB Store
interface DBStore {
  products: Product[];
  orders: Order[];
  customRequests: CustomRequest[];
  reviews: Review[];
  users: User[];
  qrCodeUrl?: string;
}

// Load or Initialize Store
function getStore(): DBStore {
  let store: any = null;
  try {
    if (fs.existsSync(STORE_PATH)) {
      const content = fs.readFileSync(STORE_PATH, 'utf-8');
      store = JSON.parse(content);
    }
  } catch (error) {
    console.error('Error loading data_store.json, resetting to initial data:', error);
  }
  
  // Initialize with initial data
  if (!store) {
    store = {
      products: initialProducts,
      orders: initialOrders,
      customRequests: initialCustomRequests,
      reviews: initialReviews,
      users: []
    };
  }
  
  if (!store.users) {
    store.users = [];
  }

  // Seed default admin account if none exists
  const hasAdmin = store.users.some((u: any) => u.role === 'admin');
  if (!hasAdmin) {
    store.users.push({
      id: 'admin-default',
      email: 'admin@claytales.com',
      password: 'admin',
      name: 'Art Teacher (Admin)',
      role: 'admin'
    });
  }

  saveStore(store);
  return store as DBStore;
}

function saveStore(store: DBStore) {
  try {
    const dir = path.dirname(STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error saving data_store.json:', error);
  }
}

// Lazy-loaded Gemini Client
let genAIClient: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI | null {
  if (!genAIClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      genAIClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
  }
  return genAIClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // Static folder for uploaded photos
  const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Init store memory
  let db = getStore();

  // Helper to persist changes
  const persist = () => saveStore(db);

  // --- AUTH ENDPOINTS ---
  
  // Get admin count status
  app.get('/api/auth/status', (req, res) => {
    const admin = db.users.find(u => u.role === 'admin');
    res.json({
      hasAdmin: !!admin,
      adminEmail: admin ? admin.email : null
    });
  });

  // Register user
  app.post('/api/auth/register', (req, res) => {
    const { email, password, name, role } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Please enter all fields (name, email, password)' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const exists = db.users.some(u => u.email.toLowerCase().trim() === normalizedEmail);
    if (exists) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    // Single admin constraint
    if (role === 'admin') {
      const hasAdmin = db.users.some(u => u.role === 'admin');
      if (hasAdmin) {
        return res.status(400).json({ error: 'An admin account has already been created. Only one admin account is permitted.' });
      }
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      email: normalizedEmail,
      password,
      name,
      role: role === 'admin' ? 'admin' : 'customer'
    };

    db.users.push(newUser);
    persist();

    res.status(201).json({
      success: true,
      user: {
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  });

  // Login user
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Please enter email and password' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = db.users.find(u => u.email.toLowerCase().trim() === normalizedEmail && u.password === password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({
      success: true,
      user: {
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  });

  // Quick shortcut login (for instant developer review)
  app.post('/api/auth/quick-login', (req, res) => {
    const { role } = req.body;
    if (role === 'admin') {
      let admin = db.users.find(u => u.role === 'admin');
      if (!admin) {
        // Automatically recreate admin if missing
        admin = {
          id: 'admin-default',
          email: 'admin@claytales.com',
          password: 'admin',
          name: 'Art Teacher (Admin)',
          role: 'admin'
        };
        db.users.push(admin);
        persist();
      }
      return res.json({
        success: true,
        user: {
          name: admin.name,
          email: admin.email,
          role: 'admin'
        }
      });
    } else {
      let customer = db.users.find(u => u.role === 'customer' && u.email === 'customer@claytales.com');
      if (!customer) {
        customer = {
          id: 'cust-default',
          email: 'customer@claytales.com',
          password: 'password',
          name: 'Sahil Sen',
          role: 'customer'
        };
        db.users.push(customer);
        persist();
      }
      return res.json({
        success: true,
        user: {
          name: customer.name,
          email: customer.email,
          role: 'customer'
        }
      });
    }
  });

  // --- PHOTO UPLOAD ENDPOINT ---
  app.post('/api/upload', (req, res) => {
    const data = req.body.data || req.body.image;
    if (!data) {
      return res.status(400).json({ error: 'No image data provided.' });
    }

    try {
      const matches = data.match(/^data:image\/([A-Za-z-+\/]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        return res.status(400).json({ error: 'Invalid image format. Must be base64 data URL.' });
      }

      const fileType = matches[1];
      const base64Data = matches[2];
      const buffer = Buffer.from(base64Data, 'base64');
      
      const ext = fileType === 'jpeg' ? 'jpg' : fileType === 'png' ? 'png' : fileType === 'webp' ? 'webp' : 'jpg';
      const cleanFilename = `product-${Date.now()}.${ext}`;
      const filePath = path.join(UPLOADS_DIR, cleanFilename);
      
      fs.writeFileSync(filePath, buffer);
      res.json({ url: `/uploads/${cleanFilename}` });
    } catch (err: any) {
      console.error('Upload handling error:', err);
      res.status(500).json({ error: 'Failed to write uploaded file to server storage.' });
    }
  });

  // --- API ENDPOINTS ---

  // 1. PRODUCTS
  app.get('/api/products', (req, res) => {
    res.json(db.products);
  });

  app.post('/api/products', (req, res) => {
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      title: req.body.title || 'Untitled Creation',
      description: req.body.description || '',
      category: req.body.category || 'Cute Animals',
      price: Number(req.body.price) || 299,
      images: req.body.images || ['https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=500&q=80'],
      materials: req.body.materials || ['Polymer Clay', 'Glossy Resin'],
      size: req.body.size || '3.0 cm x 3.0 cm',
      processingTime: req.body.processingTime || '3-5 business days',
      availability: req.body.availability !== undefined ? req.body.availability : true,
      stock: Number(req.body.stock) || 5,
      rating: 5.0,
      isBestSeller: !!req.body.isBestSeller,
      isNewArrival: true,
    };
    db.products.unshift(newProd);
    persist();
    res.status(201).json(newProd);
  });

  app.put('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const index = db.products.findIndex((p) => p.id === id);
    if (index !== -1) {
      db.products[index] = {
        ...db.products[index],
        ...req.body,
        price: Number(req.body.price) || db.products[index].price,
        stock: Number(req.body.stock) || db.products[index].stock,
      };
      persist();
      res.json(db.products[index]);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  });

  app.delete('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const initialLen = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);
    if (db.products.length < initialLen) {
      persist();
      res.json({ success: true, message: 'Product deleted' });
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  });

  // 2. REVIEWS
  app.get('/api/reviews', (req, res) => {
    res.json(db.reviews);
  });

  app.post('/api/reviews', (req, res) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: req.body.productId || 'prod-1',
      customerName: req.body.customerName || 'Anonymous Clay Lover',
      rating: Number(req.body.rating) || 5,
      comment: req.body.comment || '',
      date: new Date().toISOString().split('T')[0],
      avatar: req.body.avatar || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80`,
      isApproved: true, // Auto-approve for beautiful interactive portfolio experience
    };
    db.reviews.unshift(newReview);

    // Recalculate product ratings
    const prodReviews = db.reviews.filter((r) => r.productId === newReview.productId);
    const avgRating = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
    const pIndex = db.products.findIndex((p) => p.id === newReview.productId);
    if (pIndex !== -1) {
      db.products[pIndex].rating = parseFloat(avgRating.toFixed(1));
    }

    persist();
    res.status(201).json(newReview);
  });

  // Review approval/deletion
  app.put('/api/reviews/:id/approve', (req, res) => {
    const { id } = req.params;
    const review = db.reviews.find((r) => r.id === id);
    if (review) {
      review.isApproved = true;
      persist();
      res.json(review);
    } else {
      res.status(404).json({ error: 'Review not found' });
    }
  });

  app.delete('/api/reviews/:id', (req, res) => {
    const { id } = req.params;
    db.reviews = db.reviews.filter((r) => r.id !== id);
    persist();
    res.json({ success: true });
  });

  // 3. ORDERS
  app.get('/api/orders', (req, res) => {
    res.json(db.orders);
  });

  app.get('/api/orders/track/:id', (req, res) => {
    const { id } = req.params;
    const order = db.orders.find((o) => o.id.toUpperCase() === id.toUpperCase());
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  });

  app.get('/api/orders/:id', (req, res) => {
    const { id } = req.params;
    const order = db.orders.find((o) => o.id.toUpperCase() === id.toUpperCase());
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  });

  // --- SETTINGS ENDPOINTS ---
  app.get('/api/settings/qr', (req, res) => {
    res.json({ qrCodeUrl: db.qrCodeUrl || '' });
  });

  app.post('/api/settings/qr', (req, res) => {
    db.qrCodeUrl = req.body.qrCodeUrl || '';
    persist();
    res.json({ success: true, qrCodeUrl: db.qrCodeUrl });
  });

  app.post('/api/orders', (req, res) => {
    const orderNum = `CT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: orderNum,
      customerName: req.body.customerName || 'Anonymous',
      customerEmail: req.body.customerEmail || '',
      customerPhone: req.body.customerPhone || '',
      items: req.body.items || [],
      totalPrice: Number(req.body.totalPrice) || 0,
      status: 'Order Received',
      trackingUpdates: [
        {
          status: 'Order Received',
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          description: 'Thank you! We have received your order payment reference and are reviewing raw materials.',
        },
      ],
      paymentStatus: req.body.paymentStatus || 'Pending',
      paymentMethod: req.body.paymentMethod || 'UPI (Google Pay)',
      shippingAddress: req.body.shippingAddress || 'No Address Provided',
      orderDate: new Date().toISOString().split('T')[0],
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      isCustomOrder: !!req.body.isCustomOrder,
      customDetailsId: req.body.customDetailsId || undefined,
    };

    // Deduct stock
    newOrder.items.forEach((item) => {
      const prod = db.products.find((p) => p.id === item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });

    db.orders.unshift(newOrder);
    persist();
    res.status(201).json(newOrder);
  });

  app.put('/api/orders/:id/status', (req, res) => {
    const { id } = req.params;
    const { status, description } = req.body;
    const order = db.orders.find((o) => o.id === id);

    if (order) {
      order.status = status as OrderStatus;
      order.trackingUpdates.push({
        status: status as OrderStatus,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        description: description || `Order moved to status: ${status}`,
      });
      persist();
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  });

  app.put('/api/orders/:id/payment-status', (req, res) => {
    const { id } = req.params;
    const { paymentStatus } = req.body;
    const order = db.orders.find((o) => o.id === id);

    if (order) {
      order.paymentStatus = paymentStatus;
      persist();
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  });

  // 4. CUSTOM REQUESTS
  app.get('/api/custom-requests', (req, res) => {
    res.json(db.customRequests);
  });

  app.post('/api/custom-requests', async (req, res) => {
    const id = `cust-${Date.now().toString().substring(8)}`;
    
    // Gemini AI Analysis block
    let aiFeedback = '✨ **Clay Tales Design Studio Feedback:**\n- Hand-sculpted in premium polymer clay.\n- Double cured for maximum durability.\n- Glossy UV resin finish.';
    
    try {
      const ai = getGemini();
      if (ai) {
        const desc = req.body.description || 'clay keychain';
        const prompt = `You are a professional miniature handmade clay art consultant guiding an art teacher. A customer wants a custom design: "${desc}".
Briefly generate a formatted professional design breakdown with 3 short bullet points:
1. Sculpting Guidelines (clay color mix, proportions, structure support like pin inserts)
2. Colors & Shading (hand-painting details, fine lines)
3. UV Resin & Glaze (resin layer count, areas to protect)
Keep your reply short (max 100-120 words total), structured, warm and cozy, signed by 'Clay Tales AI Co-Creator'.`;
        
        const response = await ai.models.generateContent({
          model: 'gemini-3.5-flash',
          contents: prompt,
        });
        
        if (response && response.text) {
          aiFeedback = `✨ **Clay Tales AI Design Assistant Feedback:**\n\n${response.text}`;
        }
      }
    } catch (err) {
      console.error('Failed to get Gemini analysis for custom request:', err);
    }

    const newRequest: CustomRequest = {
      id,
      name: req.body.name || 'Anonymous',
      email: req.body.email || '',
      phone: req.body.phone || '',
      description: req.body.description || '',
      quantity: Number(req.body.quantity) || 1,
      preferredDate: req.body.preferredDate || new Date().toISOString().split('T')[0],
      inspirationImage: req.body.inspirationImage || null,
      status: 'Pending Review',
      aiAnalysis: aiFeedback,
    };

    db.customRequests.unshift(newRequest);
    persist();
    res.status(201).json(newRequest);
  });

  app.put('/api/custom-requests/:id/status', (req, res) => {
    const { id } = req.params;
    const { status, orderId } = req.body;
    const custom = db.customRequests.find((cr) => cr.id === id);
    if (custom) {
      custom.status = status;
      if (orderId) custom.orderId = orderId;
      persist();
      res.json(custom);
    } else {
      res.status(404).json({ error: 'Custom request not found' });
    }
  });

  // 5. GEMINI AI - STORY GENERATOR
  app.post('/api/gemini/clay-story', async (req, res) => {
    const { productTitle, category } = req.body;
    try {
      const ai = getGemini();
      if (!ai) {
        return res.json({ story: `Every piece at Clay Tales is hand-sculpted with love, patience, and meticulous attention to detail. This ${productTitle} is part of our beloved ${category} collection, bringing warmth and whimsical charm to your daily life.` });
      }

      const prompt = `Write a super cute, whimsical, and cozy story behind this handmade clay art item: "${productTitle}" under the category "${category}".
It is hand-sculpted from polymer clay, detailed lovingly with acrylic paint, and glazed with premium UV resin by an Art Teacher.
Write a charming story in about 80-100 words. Make it feel incredibly heartwarming, imaginative, and cozy.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
      });

      res.json({ story: response.text });
    } catch (err: any) {
      console.error('Gemini Story error:', err);
      res.json({ story: `Deep in the cozy corner of our sun-drenched classroom, this little ${productTitle} was sculpted with fine details, soft colors, and a glossy coat of protective resin. It's ready to travel to its new home, bringing an adorable touch of whimsy and warmth wherever it goes!` });
    }
  });

  // 6. GEMINI AI - COZY DESIGN CHAT
  app.post('/api/gemini/design-assistant', async (req, res) => {
    const { idea } = req.body;
    try {
      const ai = getGemini();
      if (!ai) {
        return res.json({ response: `That sounds like a beautiful idea! To customize your clay creation, we can mix pastel hues, hand-sculpt fine lines, and cure it under double UV resin coatings for the perfect durable, glossy finish. Please fill out our custom request form so we can start designing!` });
      }

      const prompt = `You are a cozy, warm, and highly skilled clay art counselor at 'Clay Tales'.
A user shares their design idea: "${idea}".
Respond as a friendly Art Teacher. Validate their cute idea, offer 2 cute suggestions (e.g., adding miniature rosy cheeks, choosing beautiful pastel color combinations like lavender or blush pink, or adding tiny sparkles/gold flakes).
Keep it warm, encouraging, conversational, and under 120 words.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
      });

      res.json({ response: response.text });
    } catch (err: any) {
      res.json({ response: `That is a lovely concept! Handcrafting that in polymer clay will look adorable. I recommend using soft, high-quality clay with a glossy UV resin cover. Submit your request through the Custom Order form and we can refine every little detail!` });
    }
  });

  // 7. FAQS list
  app.get('/api/faqs', (req, res) => {
    res.json(initialFAQs);
  });

  // Vite development middleware or static production setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
