/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Order, CustomRequest, Review } from './types';

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    title: 'Strawberry Chubby Cat Keychain',
    description: 'An absolutely adorable chubby white cat wearing a miniature strawberry hat! Hand-sculpted from premium polymer clay, detailed with delicate pastel pink cheeks, hand-painted eyes, and sealed with high-quality UV resin for a durable, glass-like glossy finish. Each little cat tells its own sweet story of slow crafts and warmth.',
    category: 'Cute Animals',
    price: 349, // ₹ INR
    images: [
      '/src/assets/images/chubby_animal_keychains_1782569038467.jpg',
      'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=500&q=80'
    ],
    materials: ['Polymer Clay', 'Acrylic Paint', 'Glossy UV Resin', 'Stainless Steel Ring'],
    size: '3.2 cm x 3.0 cm',
    processingTime: '3-5 business days',
    availability: true,
    stock: 12,
    rating: 4.9,
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: 'prod-2',
    title: 'Royal Pastel Frog Keychain',
    description: 'Leap into a fairy tale with this precious pastel green frog wearing a hand-sculpted gold crown. Perfect for adding a touch of whimsy to your daily keys or backpack. Each piece is individually detailed, painted under magnifying lamps, and resin-coated to withstand the elements.',
    category: 'Cute Animals',
    price: 380,
    images: [
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=500&q=80',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=500&q=80'
    ],
    materials: ['Polymer Clay', 'Golden Pigment Paint', 'Premium UV Resin', 'Keychain Swivel Clip'],
    size: '2.8 cm x 2.8 cm',
    processingTime: '3-5 business days',
    availability: true,
    stock: 8,
    rating: 4.8,
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: 'prod-3',
    title: 'Glazed Strawberry Donut & Boba Set',
    description: 'Double the sweetness! This set features a realistic, ultra-miniature glazed strawberry donut with micro-sprinkles, paired with a tiny pink boba tea cup containing real-looking miniature tapioca pearls inside a resin-filled cylinder. Handcrafted with microscopic detail for food lovers.',
    category: 'Food Miniatures',
    price: 450,
    images: [
      '/src/assets/images/miniature_food_keychains_1782569054337.jpg',
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80'
    ],
    materials: ['Polymer Clay', 'Liquid Fimo Gel', 'Colored Chalk Pastels', 'Glossy UV Resin'],
    size: '2.5 cm (donut diameter), 3.5 cm (boba height)',
    processingTime: '4-6 business days',
    availability: true,
    stock: 6,
    rating: 5.0,
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: 'prod-4',
    title: 'Happy Face Avocado Toast',
    description: 'Start your morning with a smile. This adorable miniature avocado toast features a perfectly textured brown crust, rich green avocado spread, a tiny happy face detailed with acrylic paint, and tiny hand-sculpted chili flakes on top! Sealed with high-gloss resin.',
    category: 'Food Miniatures',
    price: 320,
    images: [
      'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=500&q=80'
    ],
    materials: ['Polymer Clay', 'Acrylic Paint', 'Texture Tools', 'Glossy Resin Coat'],
    size: '3.0 cm x 2.6 cm',
    processingTime: '3-5 days',
    availability: true,
    stock: 15,
    rating: 4.7,
    isBestSeller: false,
    isNewArrival: false
  },
  {
    id: 'prod-5',
    title: 'Guardian Celestial Star Keychain',
    description: 'A magical, pastel lavender star figurine detailed with tiny angel wings, a shy blushing expression, and gold stars hand-painted on its points. Perfect for anime fans, pastel goth designs, and magical girl aesthetics. Sparkling micro-glitter is blended directly into the resin for a cosmic shimmer.',
    category: 'Cartoon Characters',
    price: 390,
    images: [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80'
    ],
    materials: ['Sculpey Premo Clay', 'Sparkling Dust', 'Acrylic Paint', 'Durable UV Shield'],
    size: '3.5 cm x 3.5 cm',
    processingTime: '5-7 business days',
    availability: true,
    stock: 5,
    rating: 4.9,
    isBestSeller: true,
    isNewArrival: true
  },
  {
    id: 'prod-6',
    title: 'Custom Pastel Floral Initial Keychain',
    description: 'A premium, personalized letter keychain decorated with hand-sculpted miniature floral blooms, tiny green leaves, and delicate gold flakes. Enter your desired letter, and it will be sculpted from scratch in a soft pastel cream or blush pink base, meticulously adorned with microminiature roses.',
    category: 'Personalized Name Keychains',
    price: 499,
    images: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=500&q=80'
    ],
    materials: ['Polymer Clay', 'Genuine Gold Flakes', 'Hand-mixed Pastel Pigments', 'Heavy Duty Key Ring'],
    size: 'Approx. 4.0 cm height (varies by letter)',
    processingTime: '7-10 business days',
    availability: true,
    stock: 20,
    rating: 5.0,
    isBestSeller: true,
    isNewArrival: true
  },
  {
    id: 'prod-7',
    title: 'Interlocking Hearts Couple Set',
    description: 'The perfect symbol of connection. Two separate keychains (one soft blush pink, one gentle lavender) sculpted in a puzzle-piece shape. When brought together, they interlock to form a complete, gorgeous heart with hand-painted gold initials. Finished with glossy UV resin.',
    category: 'Couple Keychains',
    price: 650,
    images: [
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=500&q=80'
    ],
    materials: ['Polymer Clay', 'Interlocking Keychains (Set of 2)', 'Gold Metallic Paint', 'UV Gloss Finish'],
    size: 'Combined: 4.5 cm x 4.0 cm',
    processingTime: '5-7 business days',
    availability: true,
    stock: 10,
    rating: 4.9,
    isBestSeller: false,
    isNewArrival: false
  },
  {
    id: 'prod-8',
    title: 'Witchy Pastel Pumpkin Charm',
    description: 'Celebrate the cozy autumn vibes year-round with this cute lavender pumpkin wearing a miniature, crooked black witch hat detailed with a tiny orange band and gold buckle. Perfectly sculpted grooves and a glossy resin glaze make this an irresistible accessory.',
    category: 'Festival Collection',
    price: 420,
    images: [
      'https://images.unsplash.com/photo-1508349682734-18100f0152f7?auto=format&fit=crop&w=500&q=80'
    ],
    materials: ['Polymer Clay', 'Sculpting Glaze', 'Witch Hat Detail', 'Silver Lobster Swivel Clip'],
    size: '3.0 cm x 3.2 cm',
    processingTime: '3-5 business days',
    availability: true,
    stock: 7,
    rating: 4.8,
    isBestSeller: false,
    isNewArrival: false
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    customerName: 'Anjali Sharma',
    rating: 5,
    comment: 'Oh my gosh, the strawberry cat keychain is even cuter in person! The UV resin finish makes it look so shiny and glass-like, and it is very solid and sturdy. Absolutely love that it was handmade by an art teacher. Truly a work of art!',
    date: '2026-06-15',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    isApproved: true
  },
  {
    id: 'rev-2',
    productId: 'prod-3',
    customerName: 'Rohit Verma',
    rating: 5,
    comment: 'The level of detail on the miniature donut and boba is mindblowing. There are actual tiny boba pearls inside the cup! Highly recommend Clay Tales. Packing was very beautiful too, came in a lovely hand-stamped kraft box.',
    date: '2026-06-20',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    isApproved: true
  },
  {
    id: 'rev-3',
    productId: 'prod-6',
    customerName: 'Meera Nair',
    rating: 5,
    comment: 'Ordered a customized floral initial "M" keychain as a birthday gift for my sister. She was absolutely thrilled! The tiny sculpted clay roses are so intricate, and the touch of gold flakes is gorgeous. Worth every rupee.',
    date: '2026-06-22',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    isApproved: true
  }
];

export const initialOrders: Order[] = [
  {
    id: 'CT-9821',
    customerName: 'Sahil Sen',
    customerEmail: 'sbiclerksahil@gmail.com',
    customerPhone: '+91 98765 43210',
    items: [
      {
        productId: 'prod-1',
        quantity: 1,
        title: 'Strawberry Chubby Cat Keychain',
        price: 349,
        image: '/src/assets/images/chubby_animal_keychains_1782569038467.jpg',
        giftWrap: true,
        wrapMessage: 'Happy Birthday! May your day be as sweet as this chubby cat!'
      }
    ],
    totalPrice: 379, // Includes ₹30 gift wrapping
    status: 'UV Resin Coating',
    trackingUpdates: [
      {
        status: 'Order Received',
        date: '2026-06-25 10:30',
        description: 'Thank you! We have received your order and are preparing the high-quality polymer clay base.'
      },
      {
        status: 'Designing',
        date: '2026-06-25 14:15',
        description: 'Drawing the design and preparing color pigments matching the reference palette.'
      },
      {
        status: 'Sculpting',
        date: '2026-06-26 09:00',
        description: 'Meticulously hand-sculpting the chubby cat and strawberry hat with precision clay tools.'
      },
      {
        status: 'Painting',
        date: '2026-06-26 15:30',
        description: 'Baking completed! Hand-painting the smiling whiskers and rosy blush under magnification.'
      },
      {
        status: 'UV Resin Coating',
        date: '2026-06-27 11:00',
        description: 'Applying premium UV resin layers and curing under UV lamps for the signature glass glaze.'
      }
    ],
    paymentStatus: 'Paid',
    paymentMethod: 'UPI (GPay)',
    shippingAddress: 'Flat 402, Lotus Residency, Baner Road, Pune, Maharashtra - 411045',
    orderDate: '2026-06-25',
    estimatedDelivery: '2026-07-02',
    isCustomOrder: false
  },
  {
    id: 'CT-7104',
    customerName: 'Priya Patel',
    customerEmail: 'priya@gmail.com',
    customerPhone: '+91 91234 56789',
    items: [
      {
        productId: 'prod-3',
        quantity: 2,
        title: 'Glazed Strawberry Donut & Boba Set',
        price: 450,
        image: '/src/assets/images/miniature_food_keychains_1782569054337.jpg',
        giftWrap: false
      }
    ],
    totalPrice: 900,
    status: 'Delivered',
    trackingUpdates: [
      {
        status: 'Order Received',
        date: '2026-06-20 11:00',
        description: 'Order received and checked for material availability.'
      },
      {
        status: 'Designing',
        date: '2026-06-20 15:00',
        description: 'Preparing the donut base glaze pastel shade.'
      },
      {
        status: 'Sculpting',
        date: '2026-06-21 10:00',
        description: 'Sculpting donuts, texturing crust, and filling miniature boba cups.'
      },
      {
        status: 'Painting',
        date: '2026-06-21 16:00',
        description: 'Adding microscopic sprinkles and glaze shading.'
      },
      {
        status: 'UV Resin Coating',
        date: '2026-06-22 11:00',
        description: 'Sealing with double UV protective high-gloss glaze.'
      },
      {
        status: 'Quality Check',
        date: '2026-06-22 15:00',
        description: 'Stress-testing steel hooks and resin durability. Pass.'
      },
      {
        status: 'Packing',
        date: '2026-06-23 09:30',
        description: 'Hand-stamping kraft boxes, enclosing care cards and lavender sprigs.'
      },
      {
        status: 'Shipped',
        date: '2026-06-23 14:00',
        description: 'Dispatched via Express Courier. Tracking ID: EXP-3019348.'
      },
      {
        status: 'Delivered',
        date: '2026-06-26 12:45',
        description: 'Package delivered safely to the customer door. Handcrafted memories unlocked!'
      }
    ],
    paymentStatus: 'Paid',
    paymentMethod: 'Credit Card',
    shippingAddress: 'A-12, Green Glen Layout, Bellandur, Bengaluru, Karnataka - 560103',
    orderDate: '2026-06-20',
    estimatedDelivery: '2026-06-27',
    isCustomOrder: false
  }
];

export const initialCustomRequests: CustomRequest[] = [
  {
    id: 'cust-101',
    name: 'Karan Mehra',
    email: 'karan@gmail.com',
    phone: '+91 88888 77777',
    description: 'I would like a customized keychain of my pet golden retriever, wearing a small blue detective hat (like Sherlock Holmes). He should be holding a tiny magnifying glass. Can you make him look chubby and cute?',
    quantity: 1,
    preferredDate: '2026-07-10',
    status: 'Approved',
    aiAnalysis: '✨ **Clay Tales AI Design Assistant Feedback:**\n- **Sculpting Guidelines:** Use a warm ochre/mustard polymer clay for the golden retriever body. Keep it chubby and circular. Sculpt the tiny blue deerstalker detective hat separately and attach it securely before baking. Embed a tiny stainless steel eye-pin through the hat into the retriever head for extra durability.\n- **Colors & Details:** Acrylic paint shading around the muzzle and floppy ears. Hand-paint a simple smile and tiny rosy cheeks. The magnifying glass can be a pre-made metallic charm or sculpted out of black and silver wire filled with clear resin!\n- **UV Resin Coat:** Apply two layers of UV Resin, curing for 120s per layer, ensuring the detective hat crevices are completely covered for heavy-duty protection.',
    orderId: 'CT-CUSTOM-101'
  }
];

export const initialFAQs = [
  {
    question: 'How long does it take to process an order?',
    answer: 'Since every item is carefully hand-sculpted, baked, painted, and resin-coated, our standard retail products take 3 to 7 business days to process. Customized orders or personalized initial keychains can take 7 to 10 business days to sculpt and finish.'
  },
  {
    question: 'Can I request a highly personalized custom design?',
    answer: 'Absolutely! Clay Tales specializes in custom creations, such as pet portraits, custom couple figurines, themed keychains, and miniature replicas. Simply head over to our "Custom Orders" section, fill out the form with your idea and optionally upload a reference/inspiration photo. We will review it and get back to you with ideas!'
  },
  {
    question: 'Do you ship all across India and internationally?',
    answer: 'Yes! We ship all over India with express delivery (takes 2-5 days post shipping). International shipping can be arranged upon special request via our WhatsApp or Instagram channels.'
  },
  {
    question: 'What is polymer clay and is it durable?',
    answer: 'Polymer clay is a highly durable, lightweight crafting material. Once baked, it turns into a sturdy plastic-like state. To ensure our pieces are long-lasting, water-resistant, and drop-proof, we coat every creation with premium UV resin, giving them a rich glossy finish and extreme durability.'
  },
  {
    question: 'How should I care for and clean my clay art keychain?',
    answer: 'Thanks to the glossy UV resin layer, our keychains are water-resistant and easy to clean! Simply wipe them gently with a soft, damp cloth or microfiber towel. Avoid soaking them in water for long periods or exposing them to harsh chemicals like perfume or acetone.'
  },
  {
    question: 'What is the background of the artist?',
    answer: 'Hi, I am an Art Teacher! Clay Tales is my passion project where my professional experience in color theory, sculpture, and miniature artwork reflects in every tiny piece of handcrafted joy.'
  }
];
