/* ==========================================================================
   UPCOMER NEXT-GEN MULTI-VIEW E-COMMERCE PLATFORM - COMPLETE APP LOGIC
   Includes: Real-time Live Search & Autocomplete, Multi-View Routing,
   Dynamic Product Detail Engine, Reactive Cart & Summary Calculations,
   Multi-Step Checkout & Order Tracking, Wishlist & Quick View Drawers,
   User Authentication & Persistence, Theme Toggle & Toast Notifications.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  /* --------------------------------------------------------------------------
     1. COMPREHENSIVE PRODUCTS DATABASE (With Dedicated Colors & Real Product Images)
     -------------------------------------------------------------------------- */
  const productsDatabase = [
    {
      id: 'p1',
      brand: 'NIKE',
      name: 'Nike Air Max Athletic Running Sneakers',
      category: 'footwear',
      section: 'just-viewed',
      price: 100.00,
      oldPrice: 130.00,
      rating: 5,
      reviews: 858,
      image: 'assets/images/products/white_running_sneakers.jpg',
      description: 'Experience superior bounce, breathable lightweight mesh comfort, and modern aerodynamic styling engineered for peak athletic performance and everyday casual luxury.',
      sku: 'UPC-NK-8921',
      categoryMeta: 'Footwear, Athletic Sneakers, Running',
      variantType: 'Size',
      sizes: ['US 8 (EU 41)', 'US 8.5 (EU 42)', 'US 9.5 (EU 43)', 'US 10.5 (EU 44)', 'US 11.5 (EU 45)'],
      colors: [
        { name: 'Triple White', hex: '#ffffff', border: '2px solid #94a3b8', img: 'assets/images/products/white_running_sneakers.jpg', filter: 'none' },
        { name: 'Desert Tan', hex: '#d2b48c', border: 'none', img: 'assets/images/products/tan_sneakers.jpg', filter: 'none' },
        { name: 'Stealth Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/black_running_sneakers.jpg', filter: 'none' },
        { name: 'Crimson Red', hex: '#ef4444', border: 'none', img: 'assets/images/products/red_running_sneakers.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p2',
      brand: 'PUMA',
      name: 'Puma Mid WTR 9507971 Desert Tan Sneakers',
      category: 'footwear',
      section: 'just-viewed',
      price: 86.00,
      oldPrice: 110.00,
      rating: 5,
      reviews: 512,
      image: 'assets/images/products/tan_sneakers.jpg',
      description: 'Rugged desert tan aesthetic with padded ankle support, shock-dampening rubber midsole, and all-weather traction sole.',
      sku: 'UPC-PM-9507',
      categoryMeta: 'Footwear, High-Top, Urban',
      variantType: 'Size',
      sizes: ['US 8 (EU 41)', 'US 8.5 (EU 42)', 'US 9.5 (EU 43)', 'US 10.5 (EU 44)', 'US 11.5 (EU 45)'],
      colors: [
        { name: 'Desert Tan', hex: '#d2b48c', border: 'none', img: 'assets/images/products/tan_sneakers.jpg', filter: 'none' },
        { name: 'Triple White', hex: '#ffffff', border: '2px solid #94a3b8', img: 'assets/images/products/white_running_sneakers.jpg', filter: 'none' },
        { name: 'Obsidian Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/black_running_sneakers.jpg', filter: 'none' },
        { name: 'Crimson Red', hex: '#ef4444', border: 'none', img: 'assets/images/products/red_running_sneakers.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p3',
      brand: 'ADIDAS',
      name: 'Adidas Stealth Twisthfit Prime Runner',
      category: 'footwear',
      section: 'just-viewed',
      price: 79.97,
      oldPrice: 95.00,
      rating: 4,
      reviews: 310,
      image: 'assets/images/products/black_running_sneakers.jpg',
      description: 'Primeknit upper with Boost cushioning technology providing endless energy return on asphalt and trail surfaces.',
      sku: 'UPC-AD-3310',
      categoryMeta: 'Footwear, Running, Lightweight',
      variantType: 'Size',
      sizes: ['US 8 (EU 41)', 'US 8.5 (EU 42)', 'US 9.5 (EU 43)', 'US 10.5 (EU 44)', 'US 11.5 (EU 45)'],
      colors: [
        { name: 'Stealth Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/black_running_sneakers.jpg', filter: 'none' },
        { name: 'Triple White', hex: '#ffffff', border: '2px solid #94a3b8', img: 'assets/images/products/white_running_sneakers.jpg', filter: 'none' },
        { name: 'Desert Tan', hex: '#d2b48c', border: 'none', img: 'assets/images/products/tan_sneakers.jpg', filter: 'none' },
        { name: 'Crimson Red', hex: '#ef4444', border: 'none', img: 'assets/images/products/red_running_sneakers.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p4',
      brand: 'JBL',
      name: 'JBL T450BT Wireless Noise-Cancelling Headphones',
      category: 'electronics',
      section: 'just-viewed',
      price: 135.00,
      oldPrice: 160.00,
      rating: 5,
      reviews: 1420,
      image: 'assets/images/products/black_headphones.jpg',
      description: 'Signature JBL Pure Bass sound with 40-hour battery life, active noise cancelling, and ultra-soft memory foam earcups.',
      sku: 'UPC-JBL-450B',
      categoryMeta: 'Electronics, Audio, Wireless',
      variantType: 'Edition',
      sizes: ['Standard Wireless', 'Pro Over-Ear Edition', 'Active ANC Deluxe'],
      colors: [
        { name: 'Stealth Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/black_headphones.jpg', filter: 'none' },
        { name: 'Ocean Blue', hex: '#2563eb', border: 'none', img: 'assets/images/products/blue_headphones.jpg', filter: 'none' },
        { name: 'Studio Silver', hex: '#cbd5e1', border: '2px solid #94a3b8', img: 'assets/images/banners/headphone_hero.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p5',
      brand: 'OCULUS',
      name: 'Nebula VR Pro Next-Gen Spatial Headset',
      category: 'gaming',
      section: 'top-sellers',
      price: 299.00,
      oldPrice: 349.00,
      rating: 5,
      reviews: 4210,
      image: 'assets/images/products/vr_headset.jpg',
      description: 'Ultra-high resolution 4K per-eye optics with 6DoF inside-out tracking, spatial audio, and wireless PC streaming.',
      sku: 'UPC-VR-9042',
      categoryMeta: 'Gaming, Virtual Reality, Hardware',
      variantType: 'Storage',
      sizes: ['128 GB Base', '256 GB Pro Pack', '512 GB Ultimate Bundle'],
      colors: [
        { name: 'Obsidian Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/vr_headset.jpg', filter: 'none' },
        { name: 'Space Titanium', hex: '#64748b', border: 'none', img: 'assets/images/products/vr_headset.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p6',
      brand: 'LOREAL',
      name: 'Aurora Luxe Luxury Skincare & Beauty Set',
      category: 'beauty',
      section: 'top-sellers',
      price: 79.00,
      oldPrice: 110.00,
      rating: 5,
      reviews: 3450,
      image: 'assets/images/products/beauty_set.jpg',
      description: 'Infused with botanical peptides, hyaluronic hydration serums, and revitalizing anti-aging essential oils.',
      sku: 'UPC-BT-7721',
      categoryMeta: 'Beauty, Skincare, Organic',
      variantType: 'Collection',
      sizes: ['Trial 3-Piece Kit', 'Full 6-Piece Collection', 'VIP Gift Deluxe Box'],
      colors: [
        { name: 'Rose Gold Luxe', hex: '#f43f5e', border: 'none', img: 'assets/images/products/beauty_set.jpg', filter: 'none' },
        { name: 'Botanical Gold', hex: '#d97706', border: 'none', img: 'assets/images/products/beauty_set.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p7',
      brand: 'ZARA',
      name: 'Classy Cream Autumn Trench Coat',
      category: 'clothing',
      section: 'top-sellers',
      price: 165.00,
      oldPrice: 210.00,
      rating: 5,
      reviews: 2190,
      image: 'assets/images/products/classy_light_coat.jpg',
      description: 'Double-breasted tailored wool-blend trench coat featuring tortoise buttons and water-resistant finish.',
      sku: 'UPC-ZR-1650',
      categoryMeta: 'Clothing, Women, Outerwear',
      variantType: 'Size',
      sizes: ['XS (Extra Small)', 'S (Small)', 'M (Medium)', 'L (Large)', 'XL (Comfort)'],
      colors: [
        { name: 'Classic Cream', hex: '#fdf6e2', border: '2px solid #94a3b8', img: 'assets/images/products/classy_light_coat.jpg', filter: 'none' },
        { name: 'Camel Brown', hex: '#8b5a2b', border: 'none', img: 'assets/images/products/trendy_brown_coat.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p8',
      brand: 'HERMES',
      name: 'Genuine Italian Leather Classic Bifold Wallet',
      category: 'clothing',
      section: 'top-sellers',
      price: 55.00,
      oldPrice: 75.00,
      rating: 5,
      reviews: 1840,
      image: 'assets/images/products/leather_wallet.jpg',
      description: 'Handcrafted full-grain leather with RFID-blocking technology and precision reinforced stitching.',
      sku: 'UPC-LW-5582',
      categoryMeta: 'Accessories, Leather, Wallets',
      variantType: 'Style',
      sizes: ['Slim Bifold Edition', 'RFID Passport Multi-Card', 'Executive Zippered Case'],
      colors: [
        { name: 'Classic Tan Brown', hex: '#8b5a2b', border: 'none', img: 'assets/images/products/leather_wallet.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p9',
      brand: 'NORTH FACE',
      name: 'Summit Waterproof Tactical Laptop Backpack',
      category: 'clothing',
      section: 'must-haves',
      price: 68.00,
      oldPrice: 89.00,
      rating: 5,
      reviews: 980,
      image: 'assets/images/products/blue_backpack.jpg',
      description: 'Durable water-repellent ballistic nylon with padded 16-inch laptop sleeve and ergonomic airflow back support.',
      sku: 'UPC-BP-6820',
      categoryMeta: 'Bags, Travel, Gear',
      variantType: 'Capacity',
      sizes: ['20L Daily Commuter', '30L Tactical Pro', '40L Expedition Pack'],
      colors: [
        { name: 'Navy Blue', hex: '#1e3a8a', border: 'none', img: 'assets/images/products/blue_backpack.jpg', filter: 'none' },
        { name: 'Stealth Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/black_backpack.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p10',
      brand: 'URBAN',
      name: 'Cozy Oversized Tan Fleece Pullover Hoodie',
      category: 'clothing',
      section: 'must-haves',
      price: 59.00,
      oldPrice: 79.00,
      rating: 5,
      reviews: 1250,
      image: 'assets/images/products/tan_hoodie.jpg',
      description: 'Super-soft heavyweight brushed organic cotton with ribbed cuffs and kangaroo pouch pocket.',
      sku: 'UPC-HD-5921',
      categoryMeta: 'Clothing, Menswear, Hoodies',
      variantType: 'Size',
      sizes: ['S (Slim Fit)', 'M (Regular)', 'L (Comfort)', 'XL (Oversized)'],
      colors: [
        { name: 'Desert Tan', hex: '#d2b48c', border: 'none', img: 'assets/images/products/tan_hoodie.jpg', filter: 'none' },
        { name: 'Obsidian Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/black_hoodie.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p11',
      brand: 'MANGO',
      name: 'Trendy Brown Wool Winter Overcoat',
      category: 'clothing',
      section: 'must-haves',
      price: 75.00,
      oldPrice: 99.00,
      rating: 5,
      reviews: 820,
      image: 'assets/images/products/trendy_brown_coat.jpg',
      description: 'Chic modern cut tailored overcoat with deep pockets and luxurious satin lining for cold seasons.',
      sku: 'UPC-TC-7500',
      categoryMeta: 'Clothing, Women, Coats',
      variantType: 'Size',
      sizes: ['S (Small)', 'M (Medium)', 'L (Large)', 'XL (Comfort)'],
      colors: [
        { name: 'Chestnut Brown', hex: '#8b4513', border: 'none', img: 'assets/images/products/trendy_brown_coat.jpg', filter: 'none' },
        { name: 'Cream Beige', hex: '#fdf6e2', border: '2px solid #94a3b8', img: 'assets/images/products/classy_light_coat.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p12',
      brand: 'H&M',
      name: 'Modern Knit Brown Ribbed Evening Dress',
      category: 'clothing',
      section: 'must-haves',
      price: 90.00,
      oldPrice: 120.00,
      rating: 4,
      reviews: 640,
      image: 'assets/images/products/modern_brown_dress.jpg',
      description: 'Form-fitting breathable ribbed knit fabric that transitions effortlessly from day to night.',
      sku: 'UPC-DR-9022',
      categoryMeta: 'Clothing, Dresses, Knitwear',
      variantType: 'Size',
      sizes: ['XS (Extra Small)', 'S (Small)', 'M (Medium)', 'L (Large)'],
      colors: [
        { name: 'Mocha Brown', hex: '#6f4e37', border: 'none', img: 'assets/images/products/modern_brown_dress.jpg', filter: 'none' },
        { name: 'Warm Caramel', hex: '#d97706', border: 'none', img: 'assets/images/products/light_brown_sweater.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p13',
      brand: 'AURA',
      name: 'Aura Stainless Steel Espresso Machine & Steam Frother',
      category: 'home',
      section: 'must-haves',
      price: 249.00,
      oldPrice: 320.00,
      rating: 5,
      reviews: 934,
      image: 'assets/images/products/espresso_machine.jpg',
      description: '15-bar Italian high pressure pump with precision PID temperature stability, stainless steel milk steam wand, and dual-wall crema filters.',
      sku: 'UPC-HM-8840',
      categoryMeta: 'Home & Kitchen, Appliances, Coffee',
      variantType: 'Finish',
      sizes: ['Classic Stainless Steel', 'Brushed Matte Titanium', 'Barista Deluxe Kit'],
      colors: [
        { name: 'Brushed Steel', hex: '#94a3b8', border: 'none', img: 'assets/images/products/espresso_machine.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p14',
      brand: 'AEROLUXE',
      name: 'Aeroluxe Digital Touchscreen Smart Air Fryer 6.5L',
      category: 'home',
      section: 'top-sellers',
      price: 119.00,
      oldPrice: 159.00,
      rating: 5,
      reviews: 1560,
      image: 'assets/images/products/air_fryer.jpg',
      description: '360° rapid cyclonic heat circulation, 12 one-touch smart cooking presets, non-stick dishwasher-safe basket, and ultra-crisp guilt-free frying.',
      sku: 'UPC-HM-6500',
      categoryMeta: 'Home & Kitchen, Cookware, Smart Living',
      variantType: 'Capacity',
      sizes: ['5.5L Family Edition', '6.5L Smart Pro XL', '8.0L Dual Basket Deluxe'],
      colors: [
        { name: 'Matte Obsidian & Rose Gold', hex: '#1e293b', border: 'none', img: 'assets/images/products/air_fryer.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p15',
      brand: 'SONY',
      name: 'Sony WH-1000XM5 Studio Wireless Headphones',
      category: 'electronics',
      section: 'must-haves',
      price: 348.00,
      oldPrice: 399.00,
      rating: 5,
      reviews: 3120,
      image: 'assets/images/products/blue_headphones.jpg',
      description: 'Industry-leading noise cancellation with Auto NC Optimizer, crystal-clear hands-free calling, and 30-hour battery life with quick charging.',
      sku: 'UPC-SN-1000M5',
      categoryMeta: 'Electronics, Audio, Premium Headsets',
      variantType: 'Edition',
      sizes: ['Midnight Blue', 'Silver Platinum', 'Carbon Black'],
      colors: [
        { name: 'Midnight Blue', hex: '#2563eb', border: 'none', img: 'assets/images/products/blue_headphones.jpg', filter: 'none' },
        { name: 'Carbon Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/black_headphones.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p16',
      brand: 'NIKE',
      name: 'Nike Air Zoom Crimson Dynamic Performance Runner',
      category: 'footwear',
      section: 'top-sellers',
      price: 120.00,
      oldPrice: 150.00,
      rating: 5,
      reviews: 780,
      image: 'assets/images/products/red_running_sneakers.jpg',
      description: 'Engineered for speed with responsive Zoom Air pods, lightweight dynamic containment webbing, and durable high-abrasion rubber waffle outsole.',
      sku: 'UPC-NK-9941',
      categoryMeta: 'Footwear, Athletic Shoes, Marathon',
      variantType: 'Size',
      sizes: ['US 8 (EU 41)', 'US 9 (EU 42.5)', 'US 10 (EU 44)', 'US 11 (EU 45)'],
      colors: [
        { name: 'Crimson Red', hex: '#ef4444', border: 'none', img: 'assets/images/products/red_running_sneakers.jpg', filter: 'none' },
        { name: 'Triple White', hex: '#ffffff', border: '2px solid #94a3b8', img: 'assets/images/products/white_running_sneakers.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p17',
      brand: 'APPLE',
      name: 'Apple Watch Ultra 2 Titanium GPS + Cellular 49mm',
      category: 'electronics',
      section: 'top-sellers',
      price: 799.00,
      oldPrice: 899.00,
      rating: 5,
      reviews: 2430,
      image: 'assets/images/products/apple_watch.jpg',
      description: 'Rugged 49mm aerospace titanium case, 3000-nit edge-to-edge Retina display, dual-frequency GPS, and up to 72h battery life.',
      sku: 'UPC-AP-9902',
      categoryMeta: 'Electronics, Wearables, Smartwatches',
      variantType: 'Band Style',
      sizes: ['Orange Ocean Loop', 'Midnight Trail Loop', 'Alpine Titanium Link'],
      colors: [
        { name: 'Titanium & Orange Loop', hex: '#f97316', border: 'none', img: 'assets/images/products/apple_watch.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p18',
      brand: 'APPLE',
      name: 'MacBook Pro 16-inch M3 Max Space Black',
      category: 'electronics',
      section: 'top-sellers',
      price: 2499.00,
      oldPrice: 2899.00,
      rating: 5,
      reviews: 1890,
      image: 'assets/images/products/macbook_laptop.jpg',
      description: 'Liquid Retina XDR display with ProMotion 120Hz, 16-core CPU, 40-core GPU, 36GB unified memory, and 22-hour battery life.',
      sku: 'UPC-MB-16MAX',
      categoryMeta: 'Electronics, Computers, Laptops',
      variantType: 'Memory',
      sizes: ['36GB Unified Memory', '48GB Pro Studio', '128GB Extreme Config'],
      colors: [
        { name: 'Space Black', hex: '#1e293b', border: 'none', img: 'assets/images/products/macbook_laptop.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p19',
      brand: 'NOVA',
      name: 'Nova Pro RGB Wireless Esports Gaming Controller',
      category: 'gaming',
      section: 'must-haves',
      price: 89.00,
      oldPrice: 119.00,
      rating: 5,
      reviews: 1410,
      image: 'assets/images/products/gaming_controller.jpg',
      description: 'Hall-effect anti-drift magnetic joysticks, mechanical tactile switches, customizable RGB accent halos, and ultra-low latency wireless dongle.',
      sku: 'UPC-NV-8901',
      categoryMeta: 'Gaming, Peripherals, Controllers',
      variantType: 'Edition',
      sizes: ['Standard Esports Wireless', 'Pro Tour Tournament Pack', 'Chroma RGB Deluxe'],
      colors: [
        { name: 'Matte Black & Chroma', hex: '#0f172a', border: 'none', img: 'assets/images/products/gaming_controller.jpg', filter: 'none' }
      ]
    },
    {
      id: 'p20',
      brand: 'RAY-BAN',
      name: 'Ray-Ban Classic Gold Aviator Polarized Sunglasses',
      category: 'clothing',
      section: 'must-haves',
      price: 168.00,
      oldPrice: 215.00,
      rating: 5,
      reviews: 2120,
      image: 'assets/images/products/sunglasses.jpg',
      description: 'Timeless aviator styling with 100% UV400 polarized crystal lenses, gold metal frame, and flexible comfort silicone nose pads.',
      sku: 'UPC-RB-3025',
      categoryMeta: 'Accessories, Eyewear, Sunglasses',
      variantType: 'Size',
      sizes: ['Standard 55mm', 'Large 58mm', 'XL 62mm Aviator'],
      colors: [
        { name: 'Classic Gold & Green Lens', hex: '#eab308', border: 'none', img: 'assets/images/products/sunglasses.jpg', filter: 'none' }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     2. GLOBAL REACTIVE STATE (Cart, Wishlist, User, Coupons, Orders)
     -------------------------------------------------------------------------- */
  let cart = [];
  let wishlist = new Set();
  let activeCoupon = '';
  let currentUser = window.UPCOMER_AUTH ? window.UPCOMER_AUTH.getCurrentUser() : null;
  let currentDetailProductIndex = 0;
  let currentFilterCategory = 'all';
  let placedOrders = [];

  // Try loading saved state from localStorage
  try {
    const savedCart = localStorage.getItem('upcomer_cart');
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      if (Array.isArray(parsed)) {
        cart = parsed.map(item => {
          const q = parseInt(item.qty !== undefined ? item.qty : (item.quantity !== undefined ? item.quantity : 1), 10) || 1;
          const img = item.img || item.image || 'assets/images/products/white_running_sneakers.jpg';
          const p = parseFloat(item.price) || 0;
          return {
            id: item.id || 'nike-air-max-001',
            name: item.name || 'Product',
            brand: item.brand || 'UPCOMER',
            price: p,
            qty: q,
            quantity: q,
            img: img,
            image: img,
            variant: item.variant || 'Standard'
          };
        });
      }
    }

    const savedWishlist = localStorage.getItem('upcomer_wishlist');
    if (savedWishlist) {
      const parsedWish = JSON.parse(savedWishlist);
      if (Array.isArray(parsedWish)) wishlist = new Set(parsedWish);
    }

    const savedOrders = localStorage.getItem('upcomer_orders');
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders);
      if (Array.isArray(parsedOrders)) placedOrders = parsedOrders;
    }

    const savedUser = localStorage.getItem('upcomer_current_user');
    if (savedUser) currentUser = JSON.parse(savedUser);

    const savedTheme = localStorage.getItem('upcomer_theme');
    if (savedTheme) {
      document.body.setAttribute('data-theme', savedTheme);
      updateThemeButtonUI(savedTheme);
    }
  } catch (e) {
    console.warn('localStorage read error:', e);
  }

  function saveState() {
    try {
      localStorage.setItem('upcomer_cart', JSON.stringify(cart));
      localStorage.setItem('upcomer_wishlist', JSON.stringify(Array.from(wishlist)));
      if (window.UPCOMER_STORE && typeof window.UPCOMER_STORE.updateGlobalBadges === 'function') {
        window.UPCOMER_STORE.updateGlobalBadges();
      }
    } catch (e) {
      console.warn('localStorage save error:', e);
    }
  }

  /* --------------------------------------------------------------------------
     3. MULTI-VIEW SWITCHER LOGIC
     -------------------------------------------------------------------------- */
  function switchView(targetViewId, scrollTargetSelector = null) {
    const views = document.querySelectorAll('.view-section');
    const switcherBtns = document.querySelectorAll('.switcher-btn');

    views.forEach(v => {
      if (v.id === targetViewId) {
        v.classList.add('active');
      } else {
        v.classList.remove('active');
      }
    });

    switcherBtns.forEach(btn => {
      if (btn.dataset.target === targetViewId && !btn.dataset.scroll) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (scrollTargetSelector) {
      setTimeout(() => {
        const targetEl = document.querySelector(scrollTargetSelector);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Click on view triggers
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.view-trigger') || e.target.closest('.switcher-btn');
    if (trigger && trigger.dataset.target) {
      if (e.target.closest('.quick-add-btn, .wish-toggle-btn, .quick-view-btn')) return;
      e.preventDefault();
      const targetView = trigger.dataset.target;
      const scrollTarget = trigger.dataset.scroll || null;
      const prodId = trigger.dataset.prodId || null;

      if (prodId) {
        const idx = productsDatabase.findIndex(p => p.id === prodId);
        if (idx > -1) {
          currentDetailProductIndex = idx;
          loadProductDetail(productsDatabase[currentDetailProductIndex]);
        }
      }

      if (trigger.classList.contains('highlight-trend')) {
        document.querySelectorAll('.switcher-btn').forEach(b => b.classList.remove('active'));
        trigger.classList.add('active');
      }

      switchView(targetView, scrollTarget);
    }
  });

  /* --------------------------------------------------------------------------
     4. DYNAMIC STAR RATING & CATALOG RENDERING
     -------------------------------------------------------------------------- */
  function generateStarRatingHTML(rating, reviews) {
    const fullStars = Math.floor(rating || 5);
    const hasHalf = (rating - fullStars) >= 0.3;
    const emptyStars = Math.max(0, 5 - fullStars - (hasHalf ? 1 : 0));

    let starsText = '';
    for (let i = 0; i < fullStars; i++) starsText += '★';
    if (hasHalf) starsText += '★'; // styled star
    for (let i = 0; i < emptyStars; i++) starsText += '☆';

    return `
      <div class="product-rating-row" style="display:flex; align-items:center; gap:5px; font-size:12px; margin:4px 0;">
        <span class="stars-gold" style="color:#f59e0b; letter-spacing:1px;">${starsText}</span>
        <span style="font-weight:700; color:var(--text-main); font-size:11px;">${(rating || 5.0).toFixed(1)}</span>
        <span style="color:var(--text-muted); font-size:11px;">(${reviews || 858})</span>
      </div>
    `;
  }

  function createProductCardHTML(p) {
    const isWishlisted = wishlist.has(p.id) || wishlist.has(p.name);
    const hasDiscount = p.oldPrice && p.oldPrice > p.price;
    const discountPercent = hasDiscount ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

    return `
      <div class="product-card" data-prod-id="${p.id}" data-category="${p.category}">
        <div class="card-top-actions">
          ${hasDiscount ? `<span class="card-discount-tag">${discountPercent}% OFF</span>` : '<span></span>'}
          <button class="card-icon-btn wish-toggle-btn" data-id="${p.id}" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}" aria-label="Toggle Wishlist" type="button">
            ${isWishlisted ? '❤️' : '♡'}
          </button>
        </div>

        <div class="product-thumb-wrapper view-trigger" data-target="view-detail" data-prod-id="${p.id}" title="View product details">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>

        <div class="view-trigger" data-target="view-detail" data-prod-id="${p.id}">
          <span class="product-brand-tag">${p.brand}</span>
          <h4 class="product-name-title">${p.name}</h4>
          ${generateStarRatingHTML(p.rating || 5, p.reviews || 858)}
        </div>

        <div class="product-card-footer">
          <div>
            <span class="card-price-num">$${p.price.toFixed(2)}</span>
            ${p.oldPrice ? `<span style="font-size:12.5px; color:#94a3b8; text-decoration:line-through; margin-left:6px; font-weight:600;">$${p.oldPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="quick-add-btn" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.image}" type="button">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Add</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderGrid(containerId, sectionFilter) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let items = productsDatabase;
    if (currentFilterCategory !== 'all') {
      items = productsDatabase.filter(p => p.category === currentFilterCategory);
    } else if (sectionFilter) {
      items = productsDatabase.filter(p => p.section === sectionFilter || p.category === sectionFilter);
    }

    container.innerHTML = items.map(p => createProductCardHTML(p)).join('');
  }

  function renderAllGrids() {
    renderGrid('justViewedGrid', 'just-viewed');
    renderGrid('topSellersGrid', 'top-sellers');
    renderGrid('mustHavesGrid', 'must-haves');
    renderGrid('mintProductsGrid', 'electronics');
    renderGrid('relatedProductsGrid', 'footwear');
  }

  renderAllGrids();

  /* --------------------------------------------------------------------------
     4.5. WIDE HERO SLIDERS CONTROLLER (3 Real Slides with Vertical Dots)
     -------------------------------------------------------------------------- */
  let currentHeroSlide = 0;
  let heroAutoPlayTimer = null;
  const TOTAL_HERO_SLIDES = 3;

  function goToHeroSlide(index) {
    currentHeroSlide = (index + TOTAL_HERO_SLIDES) % TOTAL_HERO_SLIDES;
    
    const slideItems = document.querySelectorAll('.hero-slide-item');
    slideItems.forEach((s, idx) => {
      if (idx === currentHeroSlide) s.classList.add('active');
      else s.classList.remove('active');
    });

    const vDots = document.querySelectorAll('#heroVerticalDots .v-dot');
    vDots.forEach((d, idx) => {
      if (idx === currentHeroSlide) d.classList.add('active');
      else d.classList.remove('active');
    });
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    heroAutoPlayTimer = setInterval(() => {
      goToHeroSlide(currentHeroSlide + 1);
    }, 6000);
  }

  function stopHeroAutoplay() {
    if (heroAutoPlayTimer) {
      clearInterval(heroAutoPlayTimer);
      heroAutoPlayTimer = null;
    }
  }

  // Next Arrow Button
  const heroNextArrowBtn = document.getElementById('heroNextArrowBtn');
  if (heroNextArrowBtn) {
    heroNextArrowBtn.addEventListener('click', () => {
      goToHeroSlide(currentHeroSlide + 1);
      startHeroAutoplay();
    });
  }

  // Vertical Dots Click
  const heroVerticalDots = document.getElementById('heroVerticalDots');
  if (heroVerticalDots) {
    heroVerticalDots.addEventListener('click', (e) => {
      const dot = e.target.closest('.v-dot');
      if (dot && dot.dataset.slide !== undefined) {
        goToHeroSlide(parseInt(dot.dataset.slide, 10));
        startHeroAutoplay();
      }
    });
  }

  // Pause on hover
  const heroCardEl = document.getElementById('heroCard');
  if (heroCardEl) {
    heroCardEl.addEventListener('mouseenter', stopHeroAutoplay);
    heroCardEl.addEventListener('mouseleave', startHeroAutoplay);
  }

  startHeroAutoplay();


  /* --------------------------------------------------------------------------
     5. DYNAMIC PRODUCT DETAIL ENGINE (View 4)
     -------------------------------------------------------------------------- */
  function loadProductDetail(productOrId) {
    let prod = productOrId;
    if (typeof productOrId === 'string') {
      prod = productsDatabase.find(p => p.id === productOrId) || productsDatabase[0];
    }
    if (!prod) return;

    currentDetailProductIndex = productsDatabase.findIndex(p => p.id === prod.id);

    const detailTitle = document.getElementById('detailTitle');
    const detailPrice = document.getElementById('detailPrice');
    const detailOldPrice = document.getElementById('detailOldPrice');
    const detailMainImg = document.getElementById('detailMainImg');
    const detailBrand = document.getElementById('detailBrand');
    const detailBreadcrumbTitle = document.getElementById('detailBreadcrumbTitle');
    const detailBreadcrumbCategory = document.getElementById('detailBreadcrumbCategory');
    const detailSummary = document.getElementById('detailSummary');
    const detailSku = document.getElementById('detailSku');
    const detailCategoryMeta = document.getElementById('detailCategoryMeta');
    const detailReviewCount = document.getElementById('detailReviewCount');
    const detailThumbsList = document.getElementById('detailThumbsList');
    const selectedColorLabel = document.getElementById('selectedColorName');
    const selectedSizeLabel = document.getElementById('selectedSizeName');
    const colorOptionsContainer = document.getElementById('detailColorOptions');
    const sizeOptionsContainer = document.getElementById('detailSizeOptions');
    const sizeSectionLabel = document.querySelector('#view-detail .variant-section:nth-of-type(2) .variant-label');

    if (detailTitle) detailTitle.textContent = prod.name;
    if (detailPrice) detailPrice.textContent = `$${prod.price.toFixed(2)}`;
    if (detailOldPrice) detailOldPrice.textContent = prod.oldPrice ? `$${prod.oldPrice.toFixed(2)}` : `$${(prod.price * 1.3).toFixed(2)}`;
    if (detailBrand) detailBrand.textContent = `${prod.brand} SERIES`;
    if (detailBreadcrumbTitle) detailBreadcrumbTitle.textContent = prod.name;
    if (detailSku) detailSku.textContent = prod.sku || 'UPC-GEN-102';
    if (detailCategoryMeta) detailCategoryMeta.textContent = prod.categoryMeta || prod.category;
    if (detailReviewCount) detailReviewCount.textContent = `(${prod.reviews || 858} customer reviews)`;

    const specSkuVal = document.getElementById('specSkuVal');
    const specCategoryVal = document.getElementById('specCategoryVal');
    const detailDescIntro = document.getElementById('detailDescIntro');
    if (specSkuVal) specSkuVal.textContent = prod.sku || 'UPC-GEN-102';
    if (specCategoryVal) specCategoryVal.textContent = prod.categoryMeta || prod.category;
    if (detailDescIntro) detailDescIntro.textContent = prod.description;

    // 1. Setup Colors tailored to this product
    const colors = prod.colors || [
      { name: 'Standard Edition', hex: '#1e293b', border: 'none', img: prod.image, filter: 'none' }
    ];
    if (selectedColorLabel) selectedColorLabel.textContent = colors[0].name;

    if (colorOptionsContainer) {
      colorOptionsContainer.innerHTML = colors.map((c, idx) => `
        <button class="color-dot ${idx === 0 ? 'active' : ''}" data-color="${c.name}" data-img="${c.img}" data-filter="${c.filter || 'none'}" style="background:${c.hex}; ${c.border ? 'border:' + c.border + ';' : ''}" title="${c.name}"></button>
      `).join('');
    }

    // 2. Setup Sizes / Editions tailored to this product
    const variantType = prod.variantType || 'Option';
    const sizes = prod.sizes || ['Standard'];
    if (sizeSectionLabel) {
      sizeSectionLabel.innerHTML = `${variantType}: <strong id="selectedSizeName">${sizes[0]}</strong>`;
    } else if (selectedSizeLabel) {
      selectedSizeLabel.textContent = sizes[0];
    }

    if (sizeOptionsContainer) {
      sizeOptionsContainer.innerHTML = sizes.map((s, idx) => `
        <button class="size-btn ${idx === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
      `).join('');
    }

    // 3. Render Product Thumbnails (Tailored strictly to this product's color variants)
    if (detailThumbsList) {
      detailThumbsList.innerHTML = colors.map((c, idx) => `
        <img src="${c.img}" alt="${c.name}" data-color="${c.name}" data-filter="${c.filter || 'none'}" class="thumb-item ${idx === 0 ? 'active' : ''}" style="${c.filter && c.filter !== 'none' ? 'filter:' + c.filter + ';' : ''}">
      `).join('');
    }

    // 4. Set Main Image to first variant
    if (detailMainImg) {
      detailMainImg.src = colors[0].img;
      detailMainImg.style.filter = colors[0].filter || 'none';
    }

    // Reset Qty to 1
    const qtyVal = document.getElementById('detailQtyVal');
    if (qtyVal) qtyVal.textContent = '1';

    // Update detail wishlist button status
    const detailWishBtn = document.getElementById('detailWishlistToggleBtn');
    if (detailWishBtn) {
      const isWish = wishlist.has(prod.id) || wishlist.has(prod.name);
      detailWishBtn.innerHTML = isWish ? '❤️ In Your Wishlist' : '♡ Add to Wishlist';
    }
  }

  // Handle clicking on card or thumbnail to load detail
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card, .view-trigger[data-prod-id]');
    if (card && card.dataset.prodId && !e.target.closest('.quick-add-btn') && !e.target.closest('.wish-toggle-btn') && !e.target.closest('.quick-view-btn')) {
      const idx = productsDatabase.findIndex(p => p.id === card.dataset.prodId);
      if (idx > -1) {
        currentDetailProductIndex = idx;
        loadProductDetail(productsDatabase[currentDetailProductIndex]);
        switchView('view-detail');
      }
    }

    // Detail Gallery Thumbnail click
    const thumb = e.target.closest('.thumb-item');
    if (thumb && document.getElementById('detailThumbsList')?.contains(thumb)) {
      const thumbs = Array.from(document.querySelectorAll('#detailThumbsList .thumb-item'));
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      const colorName = thumb.dataset.color;
      const filterStyle = thumb.dataset.filter || 'none';
      const mainImg = document.getElementById('detailMainImg');
      if (mainImg) {
        mainImg.style.opacity = '0.5';
        mainImg.src = thumb.src;
        mainImg.style.filter = filterStyle;
        setTimeout(() => { mainImg.style.opacity = '1'; }, 150);
      }

      // Synchronize with Color Dots
      if (colorName) {
        document.querySelectorAll('.color-dot').forEach(d => {
          if (d.dataset.color === colorName) d.classList.add('active');
          else d.classList.remove('active');
        });
        const nameEl = document.getElementById('selectedColorName');
        if (nameEl) nameEl.textContent = colorName;
      }
    }

    // Next / Prev Product Buttons (Fixed with .closest)
    const nextBtn = e.target.closest('#nextProductBtn');
    if (nextBtn) {
      e.preventDefault();
      currentDetailProductIndex = (currentDetailProductIndex + 1) % productsDatabase.length;
      loadProductDetail(productsDatabase[currentDetailProductIndex]);
    }

    const prevBtn = e.target.closest('#prevProductBtn');
    if (prevBtn) {
      e.preventDefault();
      currentDetailProductIndex = (currentDetailProductIndex - 1 + productsDatabase.length) % productsDatabase.length;
      loadProductDetail(productsDatabase[currentDetailProductIndex]);
    }

    // Thumb arrows
    if (e.target.id === 'thumbNextBtn') {
      const thumbs = Array.from(document.querySelectorAll('#detailThumbsList .thumb-item'));
      const activeIdx = thumbs.findIndex(t => t.classList.contains('active'));
      const nextIdx = (activeIdx + 1) % thumbs.length;
      if (thumbs[nextIdx]) thumbs[nextIdx].click();
    }
    if (e.target.id === 'thumbPrevBtn') {
      const thumbs = Array.from(document.querySelectorAll('#detailThumbsList .thumb-item'));
      const activeIdx = thumbs.findIndex(t => t.classList.contains('active'));
      const prevIdx = (activeIdx - 1 + thumbs.length) % thumbs.length;
      if (thumbs[prevIdx]) thumbs[prevIdx].click();
    }

    // Detail Color Dots (Real Interactive Variant Switching)
    const colorDot = e.target.closest('.color-dot');
    if (colorDot) {
      document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
      colorDot.classList.add('active');
      const colorName = colorDot.dataset.color || 'Standard';
      const imgSrc = colorDot.dataset.img;
      const filterStyle = colorDot.dataset.filter || 'none';

      const nameEl = document.getElementById('selectedColorName');
      if (nameEl) nameEl.textContent = colorName;

      // Switch Main Image and Thumbnail to match color
      const mainImg = document.getElementById('detailMainImg');
      if (mainImg) {
        mainImg.style.opacity = '0.5';
        if (imgSrc) mainImg.src = imgSrc;
        mainImg.style.filter = filterStyle;
        setTimeout(() => { mainImg.style.opacity = '1'; }, 150);
      }

      // Highlight matching thumbnail
      document.querySelectorAll('#detailThumbsList .thumb-item').forEach(t => {
        if (t.dataset.color === colorName) t.classList.add('active');
        else t.classList.remove('active');
      });
    }

    // Detail Size Options Click
    const sizeBtn = e.target.closest('.size-btn');
    if (sizeBtn && document.getElementById('detailSizeOptions')?.contains(sizeBtn)) {
      document.querySelectorAll('.size-btn').forEach(s => s.classList.remove('active'));
      sizeBtn.classList.add('active');
      const sizeVal = sizeBtn.dataset.size || sizeBtn.textContent;
      const nameEl = document.getElementById('selectedSizeName');
      if (nameEl) nameEl.textContent = sizeVal;
    }
  });

  // Detail Quantity Increment / Decrement
  document.getElementById('detailQtyMinus')?.addEventListener('click', () => {
    const el = document.getElementById('detailQtyVal');
    if (el) {
      let val = parseInt(el.textContent, 10) || 1;
      if (val > 1) el.textContent = val - 1;
    }
  });

  document.getElementById('detailQtyPlus')?.addEventListener('click', () => {
    const el = document.getElementById('detailQtyVal');
    if (el) {
      let val = parseInt(el.textContent, 10) || 1;
      el.textContent = val + 1;
    }
  });

  // Detail Add to Cart Action
  document.getElementById('detailAddCartBtn')?.addEventListener('click', () => {
    const prod = productsDatabase[currentDetailProductIndex] || productsDatabase[0];
    const qtyVal = parseInt(document.getElementById('detailQtyVal')?.textContent, 10) || 1;
    const selectedSize = document.getElementById('selectedSizeName')?.textContent || 'Standard';

    const existingIndex = cart.findIndex(i => i.id === prod.id && i.variant === selectedSize);
    if (existingIndex > -1) {
      cart[existingIndex].qty += qtyVal;
      cart[existingIndex].quantity = cart[existingIndex].qty;
    } else {
      cart.push({
        id: prod.id,
        name: prod.name,
        price: prod.price,
        variant: selectedSize,
        qty: qtyVal,
        quantity: qtyVal,
        img: prod.image,
        image: prod.image
      });
    }

    updateCartUI();
    saveState();
  });

  // Detail Wishlist Toggle & Gallery Heart (Silent & clean UI update)
  function toggleDetailWishlist() {
    const prod = productsDatabase[currentDetailProductIndex] || productsDatabase[0];
    const detailWishBtn = document.getElementById('detailWishlistToggleBtn');
    const galleryWishBtn = document.getElementById('galleryWishlistBtn');

    if (wishlist.has(prod.id) || wishlist.has(prod.name)) {
      wishlist.delete(prod.id);
      wishlist.delete(prod.name);
      if (detailWishBtn) detailWishBtn.innerHTML = '♡ Add to Wishlist';
      if (galleryWishBtn) galleryWishBtn.style.color = 'var(--text-muted)';
    } else {
      wishlist.add(prod.id);
      if (detailWishBtn) detailWishBtn.innerHTML = '❤️ In Your Wishlist';
      if (galleryWishBtn) galleryWishBtn.style.color = '#ef4444';
    }

    document.querySelectorAll('.global-wishlist-count').forEach(el => el.textContent = wishlist.size);
    saveState();
  }

  document.getElementById('detailWishlistToggleBtn')?.addEventListener('click', toggleDetailWishlist);
  document.getElementById('galleryWishlistBtn')?.addEventListener('click', toggleDetailWishlist);

  // Detail Share Button (Clean in-place confirmation without intrusive toast)
  const shareBtn = document.getElementById('detailShareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      const origText = shareBtn.innerHTML;
      shareBtn.innerHTML = '✓ Link Copied!';
      shareBtn.style.color = '#10b981';
      setTimeout(() => {
        shareBtn.innerHTML = origText;
        shareBtn.style.color = '';
      }, 2000);
    });
  }

  // Initial Detail Load
  loadProductDetail(productsDatabase[0]);

  /* --------------------------------------------------------------------------
     6. REACTIVE CART & SUMMARY CALCULATIONS
     -------------------------------------------------------------------------- */
  function updateCartUI() {
    let totalItems = 0;
    let subtotal = 0;

    cart.forEach(item => {
      const q = parseInt(item.qty !== undefined ? item.qty : (item.quantity !== undefined ? item.quantity : 1), 10) || 1;
      const p = parseFloat(item.price) || 0;
      const img = item.img || item.image || 'assets/images/products/white_running_sneakers.jpg';
      item.qty = q;
      item.quantity = q;
      item.price = p;
      item.img = img;
      item.image = img;

      totalItems += q;
      subtotal += p * q;
    });

    // Discount calculation
    let discount = 0;
    if (activeCoupon === 'SALEOFF20' || activeCoupon === 'FLAT100') {
      discount = Math.min(100.00, subtotal);
    } else if (activeCoupon === 'WELCOME25') {
      discount = subtotal * 0.25;
    } else if (activeCoupon === 'SAVE50') {
      discount = Math.min(50.00, subtotal);
    }

    // Shipping calculation (free over $180 or if cart is empty)
    const shipping = (subtotal > 180 || subtotal === 0) ? 0 : 15.00;
    // Taxes (5%)
    const taxes = subtotal > 0 ? (subtotal * 0.05) : 0;
    const grandTotal = Math.max(0, subtotal - discount + shipping + taxes);

    // 1. Update Global Count Badges & Header Totals
    document.querySelectorAll('.global-cart-count').forEach(el => el.textContent = totalItems);
    document.querySelectorAll('.global-cart-total').forEach(el => el.textContent = `$${grandTotal.toFixed(2)}`);
    document.querySelectorAll('.cart-badge, .global-cart-badge').forEach(badge => {
      if (totalItems > 0) {
        badge.textContent = totalItems;
        badge.style.display = 'flex';
      } else {
        badge.style.display = 'none';
      }
    });

    // Update Welcome Strip Shortcut Cart Subtitle Dynamically
    const shortcutCartSub = document.querySelector('.shortcut-cart .shortcut-sub');
    if (shortcutCartSub) {
      shortcutCartSub.innerHTML = totalItems > 0 
        ? `<span class="global-cart-count">${totalItems}</span> ${totalItems === 1 ? 'item' : 'items'} ready for checkout ($${subtotal.toFixed(2)})`
        : `0 items • Ready for shopping`;
    }

    if (window.UPCOMER_STORE && typeof window.UPCOMER_STORE.renderMiniCart === 'function') {
      window.UPCOMER_STORE.renderMiniCart();
    }

    // 2. View 3 Empty State or Full Table
    const emptyNotice = document.getElementById('emptyCartNotice');
    const fullLayout = document.getElementById('fullCartLayout');

    if (cart.length === 0) {
      if (emptyNotice) emptyNotice.style.display = 'block';
      if (fullLayout) fullLayout.style.display = 'none';
    } else {
      if (emptyNotice) emptyNotice.style.display = 'none';
      if (fullLayout) fullLayout.style.display = 'grid';
    }

    // 3. Populate Full Cart Table (View 3)
    const tbody = document.getElementById('fullCartTbody');
    if (tbody) {
      tbody.innerHTML = cart.map(item => {
        const itemImg = item.img || item.image || 'assets/images/products/white_running_sneakers.jpg';
        const itemQty = parseInt(item.qty || item.quantity || 1, 10) || 1;
        const itemPrice = parseFloat(item.price) || 0;
        const itemSubtotal = itemPrice * itemQty;
        return `
        <tr data-cart-id="${item.id}">
          <td class="col-product">
            <div class="cart-item-cell">
              <button class="remove-btn" data-id="${item.id}" title="Remove item">&times;</button>
              <img src="${itemImg}" alt="${item.name}" class="cart-thumb" onerror="this.src='assets/images/products/white_running_sneakers.jpg'">
              <div class="cart-item-meta">
                <strong class="item-name">${item.name}</strong>
                <span class="item-variant">${item.variant || 'Standard Edition'}</span>
              </div>
            </div>
          </td>
          <td class="col-price">$${itemPrice.toFixed(2)}</td>
          <td class="col-qty">
            <div class="qty-counter">
              <button class="qty-btn qty-minus" data-id="${item.id}">-</button>
              <span class="qty-val">${itemQty}</span>
              <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
            </div>
          </td>
          <td class="col-subtotal">$${itemSubtotal.toFixed(2)}</td>
        </tr>
      `;}).join('');
    }

    // 4. Update Summary Card in View 3
    const summaryTotalItems = document.getElementById('summaryTotalItems');
    const summarySubtotal = document.getElementById('summarySubtotal');
    const summaryShipping = document.getElementById('summaryShipping');
    const summaryTaxes = document.getElementById('summaryTaxes');
    const summaryDiscount = document.getElementById('summaryDiscount');
    const summaryDiscountRow = document.getElementById('summaryDiscountRow');
    const summaryActiveCouponLabel = document.getElementById('summaryActiveCouponLabel');
    const summaryGrandTotal = document.getElementById('summaryGrandTotal');

    if (summaryTotalItems) summaryTotalItems.textContent = totalItems;
    if (summarySubtotal) summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (summaryShipping) summaryShipping.textContent = shipping === 0 ? 'FREE ($0.00)' : `$${shipping.toFixed(2)}`;
    if (summaryTaxes) summaryTaxes.textContent = `$${taxes.toFixed(2)}`;
    if (summaryDiscount) summaryDiscount.textContent = `-$${discount.toFixed(2)}`;
    if (summaryActiveCouponLabel) summaryActiveCouponLabel.textContent = activeCoupon || 'None';
    if (summaryDiscountRow) summaryDiscountRow.style.display = discount > 0 ? 'flex' : 'none';
    if (summaryGrandTotal) summaryGrandTotal.textContent = `$${grandTotal.toFixed(2)}`;

    // 5. Update Cart Drawer Body
    const drawerList = document.getElementById('cartItemList');
    const drawerSubtotal = document.getElementById('drawerSubtotal');
    const drawerDiscount = document.getElementById('drawerDiscount');

    if (drawerList) {
      if (cart.length === 0) {
        drawerList.innerHTML = `
          <div style="text-align:center; padding:40px 10px; color:#94a3b8;">
            <div style="font-size:40px; margin-bottom:10px;">🛒</div>
            <strong>Your cart is currently empty</strong>
            <p style="font-size:12px; margin-top:4px;">Add items from our catalog to get started.</p>
          </div>
        `;
      } else {
        drawerList.innerHTML = cart.map(item => {
          const itemImg = item.img || item.image || 'assets/images/products/white_running_sneakers.jpg';
          const itemQty = parseInt(item.qty || item.quantity || 1, 10) || 1;
          const itemPrice = parseFloat(item.price) || 0;
          const itemSubtotal = itemPrice * itemQty;
          return `
          <div class="drawer-cart-item" style="display:flex; align-items:center; gap:12px; padding:12px 0; border-bottom:1px solid rgba(0,0,0,0.06);">
            <img src="${itemImg}" alt="${item.name}" style="width:58px; height:58px; object-fit:cover; border-radius:8px; flex-shrink:0; background:rgba(0,0,0,0.04);" onerror="this.src='assets/images/products/white_running_sneakers.jpg'">
            <div class="drawer-item-info" style="flex:1; min-width:0;">
              <strong style="display:block; font-size:13.5px; line-height:1.3; margin-bottom:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.name}</strong>
              <div class="price-row-drawer" style="font-size:12.5px; color:var(--text-muted); margin-bottom:6px;">$${itemPrice.toFixed(2)} x ${itemQty} = <strong style="color:var(--text-main);">$${itemSubtotal.toFixed(2)}</strong></div>
              <div class="drawer-qty-row">
                <div class="qty-counter" style="display:inline-flex; align-items:center; border:1px solid var(--border-light); border-radius:6px; overflow:hidden;">
                  <button class="qty-btn qty-minus" data-id="${item.id}" style="padding:2px 8px; border:none; background:transparent; cursor:pointer;">-</button>
                  <span class="qty-val" style="padding:2px 8px; font-size:12px; font-weight:700;">${itemQty}</span>
                  <button class="qty-btn qty-plus" data-id="${item.id}" style="padding:2px 8px; border:none; background:transparent; cursor:pointer;">+</button>
                </div>
              </div>
            </div>
            <button class="remove-btn" data-id="${item.id}" title="Remove" style="background:none; border:none; font-size:18px; color:#94a3b8; cursor:pointer; padding:4px;">&times;</button>
          </div>
        `;}).join('');
      }
    }

    if (drawerSubtotal) drawerSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (drawerDiscount) drawerDiscount.textContent = `-$${discount.toFixed(2)}`;
    const drawerDiscountRow = document.getElementById('drawerDiscountRow');
    if (drawerDiscountRow) drawerDiscountRow.style.display = discount > 0 ? 'flex' : 'none';

    // Update checkout modal summary
    const checkoutFinalTotal = document.getElementById('checkoutFinalTotal');
    const reviewItemsCount = document.getElementById('reviewItemsCount');
    if (checkoutFinalTotal) checkoutFinalTotal.textContent = `$${grandTotal.toFixed(2)}`;
    if (reviewItemsCount) reviewItemsCount.textContent = `${totalItems} items in cart`;

    saveState();
  }

  // Initial cart calculation
  updateCartUI();

  /* --------------------------------------------------------------------------
     7. CART INTERACTIVITY (Add, Quantity +, -, Remove, Clear, Coupons)
     -------------------------------------------------------------------------- */
  document.addEventListener('click', (e) => {
    // Quick Add Button
    const addBtn = e.target.closest('.quick-add-btn');
    if (addBtn) {
      e.stopPropagation();
      const id = addBtn.dataset.id || 'item-' + Date.now();
      const name = addBtn.dataset.name || 'Product';
      const price = parseFloat(addBtn.dataset.price) || 50.00;
      const img = addBtn.dataset.img || 'assets/images/products/white_running_sneakers.jpg';

      const existing = cart.find(i => i.id === id || i.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1, img, variant: 'Standard' });
      }
      updateCartUI();

      // Tactile button animation feedback
      const originalHTML = addBtn.innerHTML;
      addBtn.innerHTML = `<span>✓ Added</span>`;
      addBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      addBtn.style.color = '#ffffff';
      setTimeout(() => {
        addBtn.innerHTML = originalHTML;
        addBtn.style.background = '';
        addBtn.style.color = '';
      }, 1200);

      openCartDrawer();
    }

    // Detail Page Quantity Plus/Minus
    if (e.target.id === 'detailQtyMinus') {
      const valEl = document.getElementById('detailQtyVal');
      if (valEl) {
        let num = parseInt(valEl.textContent) || 1;
        if (num > 1) valEl.textContent = num - 1;
      }
    }
    if (e.target.id === 'detailQtyPlus') {
      const valEl = document.getElementById('detailQtyVal');
      if (valEl) {
        let num = parseInt(valEl.textContent) || 1;
        valEl.textContent = num + 1;
      }
    }

    // Detail Page Add to Cart
    const detailAddBtn = e.target.closest('#detailAddCartBtn');
    if (detailAddBtn) {
      const name = document.getElementById('detailTitle').textContent;
      const priceText = document.getElementById('detailPrice').textContent.replace('$', '');
      const price = parseFloat(priceText) || 100.00;
      const qtyText = document.getElementById('detailQtyVal').textContent;
      const qty = parseInt(qtyText) || 1;
      const img = document.getElementById('detailMainImg').src;
      const color = document.getElementById('selectedColorName') ? document.getElementById('selectedColorName').textContent : 'Standard';
      const size = document.getElementById('selectedSizeName') ? document.getElementById('selectedSizeName').textContent : 'Standard';
      const variant = `Color: ${color} | Size: ${size}`;

      const existing = cart.find(i => i.name === name && i.variant === variant);
      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({ id: 'detail-' + Date.now(), name, price, qty, img, variant, color, size });
      }
      saveState();
      updateCartUI();

      const origHtml = detailAddBtn.innerHTML;
      detailAddBtn.innerHTML = `<span>✓ Added to Cart!</span>`;
      detailAddBtn.style.background = '#059669';
      setTimeout(() => {
        detailAddBtn.innerHTML = origHtml;
        detailAddBtn.style.background = '';
      }, 1400);

      openCartDrawer();
    }

    // Quantity Plus / Minus in Cart Table & Drawer
    const plusBtn = e.target.closest('.qty-plus');
    if (plusBtn) {
      const id = plusBtn.dataset.id;
      const item = cart.find(i => i.id === id);
      if (item) {
        item.qty += 1;
        updateCartUI();
      }
    }

    const minusBtn = e.target.closest('.qty-minus');
    if (minusBtn) {
      const id = minusBtn.dataset.id;
      const item = cart.find(i => i.id === id);
      if (item) {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          cart = cart.filter(i => i.id !== id);
        }
        updateCartUI();
      }
    }

    // Remove Item
    const removeBtn = e.target.closest('.remove-btn');
    if (removeBtn && removeBtn.dataset.id) {
      const id = removeBtn.dataset.id;
      cart = cart.filter(i => i.id !== id);
      updateCartUI();
    }

    // Clear Cart (Instant silent reset)
    const clearBtn = e.target.closest('#clearCartLink, #drawerClearBtn, .clear-cart-btn');
    if (clearBtn) {
      e.preventDefault();
      cart = [];
      saveState();
      updateCartUI();
    }

    // Continue Shopping Button
    const continueBtn = e.target.closest('#continueShoppingBtn, .continue-shopping-btn');
    if (continueBtn) {
      e.preventDefault();
      switchView('view-amazon');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Drawer View Full Cart Button
    const drawerFullCart = e.target.closest('#drawerFullCartBtn');
    if (drawerFullCart) {
      e.preventDefault();
      closeCartDrawer();
      switchView('view-cart');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Drawer Proceed to Checkout Button
    const drawerCheckout = e.target.closest('#drawerCheckoutBtn');
    if (drawerCheckout) {
      e.preventDefault();
      closeCartDrawer();
      openCheckoutModal();
    }

    // Apply Coupon
    const applyBtn = e.target.closest('#applyCouponBtn, .apply-coupon-btn');
    if (applyBtn) {
      e.preventDefault();
      const codeInput = document.getElementById('couponCodeInput');
      const code = codeInput ? codeInput.value.trim().toUpperCase() : '';
      if (code === 'SALEOFF20' || code === 'WELCOME25' || code === 'SAVE50' || code === 'FLAT100' || code === 'SPRING20') {
        activeCoupon = code;
        updateCartUI();
        const orig = applyBtn.textContent;
        applyBtn.textContent = '✓ Applied!';
        applyBtn.style.background = '#10b981';
        setTimeout(() => {
          applyBtn.textContent = orig;
          applyBtn.style.background = '';
        }, 2000);
      } else if (code === '') {
        activeCoupon = null;
        updateCartUI();
      } else {
        if (codeInput) {
          codeInput.style.borderColor = '#ef4444';
          setTimeout(() => { if (codeInput) codeInput.style.borderColor = ''; }, 2000);
        }
      }
    }

    // Copy Promo Coupon from Strip
    if (e.target.id === 'copyCouponBtn') {
      const code = e.target.textContent.trim();
      navigator.clipboard.writeText(code);
      const couponInput = document.getElementById('couponCodeInput');
      if (couponInput) couponInput.value = code;
    }
  });

  /* --------------------------------------------------------------------------
     8. DRAWERS (Cart & Wishlist)
     -------------------------------------------------------------------------- */
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartCloseBtn = document.getElementById('cartCloseBtn');

  function openCartDrawer() {
    if (cartDrawer && cartOverlay) {
      cartDrawer.classList.add('active');
      cartOverlay.classList.add('active');
    }
  }

  function closeCartDrawer() {
    if (cartDrawer && cartOverlay) {
      cartDrawer.classList.remove('active');
      cartOverlay.classList.remove('active');
    }
  }

  document.querySelectorAll('.open-cart-trigger, #headerCartBtn, #dropdownCartBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });

  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);

  // Wishlist Drawer
  const wishlistDrawer = document.getElementById('wishlistDrawer');
  const wishlistOverlay = document.getElementById('wishlistOverlay');
  const wishlistCloseBtn = document.getElementById('wishlistCloseBtn');

  function openWishlistDrawer() {
    updateWishlistUI();
    if (wishlistDrawer && wishlistOverlay) {
      wishlistDrawer.classList.add('active');
      wishlistOverlay.classList.add('active');
    }
  }

  function closeWishlistDrawer() {
    if (wishlistDrawer && wishlistOverlay) {
      wishlistDrawer.classList.remove('active');
      wishlistOverlay.classList.remove('active');
    }
  }

  document.querySelectorAll('#headerWishlistBtn, #dropdownWishlistBtn, #megaWishlistBtn, #footerWishlistLink').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openWishlistDrawer();
    });
  });

  if (wishlistCloseBtn) wishlistCloseBtn.addEventListener('click', closeWishlistDrawer);
  if (wishlistOverlay) wishlistOverlay.addEventListener('click', closeWishlistDrawer);

  function updateWishlistUI() {
    const list = document.getElementById('wishlistItemList');
    document.querySelectorAll('.global-wishlist-count').forEach(el => el.textContent = wishlist.size);

    if (list) {
      if (wishlist.size === 0) {
        list.innerHTML = `
          <div style="text-align:center; padding:40px 10px; color:#94a3b8;">
            <div style="font-size:40px; margin-bottom:10px;">❤️</div>
            <strong>Your Wishlist is Empty</strong>
            <p style="font-size:12px; margin-top:4px;">Click the heart icon on any product to save it here.</p>
          </div>
        `;
      } else {
        const wishArray = Array.from(wishlist);
        list.innerHTML = wishArray.map(prodIdOrName => {
          const prod = productsDatabase.find(p => p.id === prodIdOrName || p.name === prodIdOrName) || {
            name: prodIdOrName,
            price: 85.00,
            image: 'assets/images/products/white_running_sneakers.jpg'
          };
          return `
            <div class="drawer-cart-item">
              <img src="${prod.image}" alt="${prod.name}">
              <div class="drawer-item-info">
                <strong>${prod.name}</strong>
                <div style="font-size:12px; color:#10b981; font-weight:700;">$${prod.price.toFixed(2)}</div>
                <button class="btn btn-primary quick-add-btn" data-id="${prod.id || 'w-' + Date.now()}" data-name="${prod.name}" data-price="${prod.price}" data-img="${prod.image}" style="font-size:11px; padding:4px 10px; margin-top:6px;">Move to Cart 🛒</button>
              </div>
              <button class="remove-btn remove-wish-btn" data-id="${prod.id || prod.name}">&times;</button>
            </div>
          `;
        }).join('');
      }
    }
    saveState();
  }

  // Wishlist item removal & toggle
  document.addEventListener('click', (e) => {
    // Remove from Wishlist drawer
    const removeWishBtn = e.target.closest('.remove-wish-btn');
    if (removeWishBtn && removeWishBtn.dataset.id) {
      wishlist.delete(removeWishBtn.dataset.id);
      updateWishlistUI();
      renderAllGrids();
    }

    // Toggle Wishlist on Product Cards
    const wishToggleBtn = e.target.closest('.wish-toggle-btn');
    if (wishToggleBtn && wishToggleBtn.dataset.id) {
      e.stopPropagation();
      const id = wishToggleBtn.dataset.id;
      const prod = productsDatabase.find(p => p.id === id);
      const name = prod ? prod.name : 'Product';

      if (wishlist.has(id) || wishlist.has(name)) {
        wishlist.delete(id);
        wishlist.delete(name);
      } else {
        wishlist.add(id);
      }
      updateWishlistUI();
      renderAllGrids();
    }

    // Detail Page Wishlist Toggle
    if (e.target.id === 'detailWishlistToggleBtn') {
      const prod = productsDatabase[currentDetailProductIndex];
      if (prod) {
        if (wishlist.has(prod.id)) {
          wishlist.delete(prod.id);
          e.target.innerHTML = '♡ Add to Wishlist';
        } else {
          wishlist.add(prod.id);
          e.target.innerHTML = '❤️ In Your Wishlist';
        }
        updateWishlistUI();
        renderAllGrids();
      }
    }

    // Move All to Cart in Wishlist
    if (e.target.id === 'addAllWishlistToCartBtn') {
      if (wishlist.size > 0) {
        wishlist.forEach(id => {
          const prod = productsDatabase.find(p => p.id === id);
          if (prod) {
            const existing = cart.find(i => i.name === prod.name);
            if (existing) existing.qty += 1;
            else cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1, img: prod.image, variant: 'Standard' });
          }
        });
        updateCartUI();
        closeWishlistDrawer();
        openCartDrawer();
      }
    }

    // Clear Wishlist
    if (e.target.id === 'clearWishlistBtn') {
      wishlist.clear();
      updateWishlistUI();
      renderAllGrids();
    }
  });


  /* --------------------------------------------------------------------------
     10. MULTI-STEP CHECKOUT MODAL & ORDER ENGINE
     -------------------------------------------------------------------------- */
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutOverlay = document.getElementById('checkoutOverlay');
  const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');

  function openCheckoutModal() {
    if (!checkoutModal || !checkoutOverlay) return;
    if (cart.length === 0) {
      if (typeof showToast === 'function') {
        showToast('Your cart is empty! Add products before checking out.');
      }
      return;
    }
    closeCartDrawer();
    checkoutOverlay.style.display = 'block';
    checkoutModal.style.display = 'block';
    setCheckoutStep(1);
    requestAnimationFrame(() => {
      checkoutModal.classList.add('active');
      checkoutOverlay.classList.add('active');
    });
  }

  function closeCheckoutModal() {
    if (!checkoutModal || !checkoutOverlay) return;
    checkoutModal.classList.remove('active');
    checkoutOverlay.classList.remove('active');
    setTimeout(() => {
      checkoutModal.style.display = 'none';
      checkoutOverlay.style.display = 'none';
    }, 150);
  }

  function setCheckoutStep(step) {
    document.querySelectorAll('.checkout-step-pane').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.step-node').forEach((n, idx) => {
      if (idx + 1 <= step) n.classList.add('active');
      else n.classList.remove('active');
    });

    const line1 = document.getElementById('stepLine1');
    const line2 = document.getElementById('stepLine2');
    if (line1) line1.className = `step-line ${step >= 2 ? 'active' : ''}`;
    if (line2) line2.className = `step-line ${step >= 3 ? 'active' : ''}`;

    const activePane = document.getElementById(`stepPane${step}`);
    if (activePane) activePane.classList.add('active');

    // Populate Step 3 review
    if (step === 3) {
      const name = document.getElementById('shipName').value;
      const addr = document.getElementById('shipAddress').value;
      const city = document.getElementById('shipCity').value;
      const state = document.getElementById('shipState').value;
      const zip = document.getElementById('shipZip').value;

      const reviewShip = document.getElementById('reviewShippingText');
      if (reviewShip) reviewShip.textContent = `${name}, ${addr}, ${city}, ${state} ${zip}`;

      const selectedMethod = document.querySelector('input[name="payMethod"]:checked');
      const reviewPay = document.getElementById('reviewPaymentText');
      if (reviewPay && selectedMethod) {
        if (selectedMethod.value === 'card') reviewPay.textContent = 'Credit / Debit Card (•••• 8921)';
        else if (selectedMethod.value === 'gpay') reviewPay.textContent = 'Google Pay / Apple Pay 1-Click';
        else if (selectedMethod.value === 'paypal') reviewPay.textContent = 'PayPal Express';
        else reviewPay.textContent = 'Cash on Delivery (COD)';
      }
    }
  }

  document.querySelectorAll('.checkout-open-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCheckoutModal();
    });
  });

  if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
  if (checkoutOverlay) checkoutOverlay.addEventListener('click', closeCheckoutModal);

  // Stepper Buttons
  document.getElementById('toStep2Btn')?.addEventListener('click', () => setCheckoutStep(2));
  document.getElementById('backToStep1Btn')?.addEventListener('click', () => setCheckoutStep(1));
  document.getElementById('toStep3Btn')?.addEventListener('click', () => setCheckoutStep(3));
  document.getElementById('backToStep2Btn')?.addEventListener('click', () => setCheckoutStep(2));

  // Payment Option Cards selection
  document.querySelectorAll('.payment-option-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.payment-option-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const cardBox = document.getElementById('cardDetailsBox');
      if (cardBox) {
        cardBox.style.display = radio.value === 'card' ? 'block' : 'none';
      }
    });
  });

  // Final Order Submit
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const orderId = `#UPC-${Math.floor(10000 + Math.random() * 90000)}`;
      const totalAmount = document.getElementById('checkoutFinalTotal').textContent;

      // Add to placed orders
      const newOrder = {
        orderId: orderId,
        date: 'Today, ' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Processing',
        itemsCount: cart.reduce((sum, i) => sum + i.qty, 0),
        total: parseFloat(totalAmount.replace('$', '')),
        eta: '3-5 business days'
      };
      placedOrders.unshift(newOrder);

      // Clear cart
      cart = [];
      updateCartUI();
      closeCheckoutModal();

      // Show Success Modal
      const successModal = document.getElementById('orderSuccessModal');
      const successOverlay = document.getElementById('orderSuccessOverlay');
      const confirmedId = document.getElementById('confirmedOrderId');

      if (confirmedId) confirmedId.textContent = orderId;
      if (successModal && successOverlay) {
        successModal.style.display = 'block';
        successOverlay.style.display = 'block';
        setTimeout(() => {
          successModal.classList.add('active');
          successOverlay.classList.add('active');
        }, 10);
      }

      showToast(`🎉 Order ${orderId} placed successfully!`);
    });
  }

  // Order Success Modal Actions
  const orderSuccessModal = document.getElementById('orderSuccessModal');
  const orderSuccessOverlay = document.getElementById('orderSuccessOverlay');

  function closeOrderSuccessModal() {
    if (orderSuccessModal && orderSuccessOverlay) {
      orderSuccessModal.classList.remove('active');
      orderSuccessOverlay.classList.remove('active');
      setTimeout(() => {
        orderSuccessModal.style.display = 'none';
        orderSuccessOverlay.style.display = 'none';
      }, 250);
    }
  }

  document.getElementById('orderSuccessContinueBtn')?.addEventListener('click', () => {
    closeOrderSuccessModal();
    switchView('view-amazon');
  });

  document.getElementById('viewMyOrdersBtn')?.addEventListener('click', () => {
    closeOrderSuccessModal();
    openOrderHistoryModal();
  });

  if (orderSuccessOverlay) orderSuccessOverlay.addEventListener('click', closeOrderSuccessModal);

  /* --------------------------------------------------------------------------
     11. PRO ORDER HISTORY & LIVE TRACKING HUB
     -------------------------------------------------------------------------- */
  const orderHistoryModal = document.getElementById('orderHistoryModal');
  const orderHistoryOverlay = document.getElementById('orderHistoryOverlay');
  const orderHistoryCloseBtn = document.getElementById('orderHistoryCloseBtn');

  function openOrderHistoryModal() {
    const list = document.getElementById('orderHistoryList');
    if (list) {
      list.innerHTML = `
        <div class="tracker-order-card">
          <!-- Header with ID, Copy and Live Status -->
          <div class="tracker-order-header">
            <div class="tracker-id-box">
              <span>Order</span>
              <strong>#UPC-84920</strong>
              <button class="copy-id-badge" onclick="navigator.clipboard.writeText('UPC-84920'); const self=this; self.textContent='✓ Copied'; setTimeout(()=>self.textContent='📋 Copy ID', 2000);">📋 Copy ID</button>
            </div>
            <div class="live-status-pill">
              <span class="radar-beacon"></span>
              <span>In Transit (On Schedule)</span>
            </div>
          </div>

          <!-- Carrier & ETA Banner -->
          <div class="tracker-delivery-banner">
            <div class="eta-text">
              <span>Estimated Delivery:</span>
              <strong>Monday, August 24, 2026 by 7:00 PM 🚚</strong>
            </div>
            <div style="font-size:12px; color:var(--text-muted);">
              Carrier: <strong>Upcomer Express Air ✈️</strong> (#UP-992014881)
            </div>
          </div>

          <!-- 4-Step Animated Interactive Progress Stepper -->
          <div class="tracker-stepper-container">
            <div class="tracker-stepper-title">Shipment Progress Timeline</div>
            <div class="tracker-stepper">
              <div class="tracker-step-item completed">
                <div class="step-node">✓</div>
                <div class="step-info-label">Order Placed</div>
                <div class="step-info-time">Aug 19, 10:24 AM</div>
              </div>
              <div class="tracker-step-item completed">
                <div class="step-node">✓</div>
                <div class="step-info-label">Packed & Inspected</div>
                <div class="step-info-time">Aug 20, 02:15 PM</div>
              </div>
              <div class="tracker-step-item active">
                <div class="step-node">🚚</div>
                <div class="step-info-label">In Transit</div>
                <div class="step-info-time">Aug 20, 04:30 PM</div>
              </div>
              <div class="tracker-step-item">
                <div class="step-node">📦</div>
                <div class="step-info-label">Delivered</div>
                <div class="step-info-time">ETA Aug 24</div>
              </div>
            </div>
          </div>

          <!-- Live GPS Transit Route Card -->
          <div class="tracker-route-box">
            <div class="tracker-route-city">
              <strong>SF Fulfillment Hub</strong>
              <span>Origin (Departed)</span>
            </div>
            <div class="tracker-route-arrow">✈️ ➔ ➔</div>
            <div class="tracker-route-city" style="text-align:center;">
              <strong style="color:#10b981;">Chicago Regional Hub #4</strong>
              <span style="color:#10b981; font-weight:700;">📍 Current Live Hub</span>
            </div>
            <div class="tracker-route-arrow">➔ ➔ 🚚</div>
            <div class="tracker-route-city" style="text-align:right;">
              <strong>New York, NY</strong>
              <span>Destination Address</span>
            </div>
          </div>

          <!-- Package Items Breakdown -->
          <div class="tracker-items-section">
            <div class="tracker-items-title">
              <span>Package Contents (3 Items)</span>
              <span>Total: <strong style="color:#10b981;">$279.00</strong></span>
            </div>

            <div class="tracker-item-row">
              <img src="assets/images/products/white_running_sneakers.jpg" alt="Nike Sneakers" class="tracker-item-thumb">
              <div class="tracker-item-meta">
                <strong>Nike Air Max Athletic Running Sneakers</strong>
                <span>Color: Triple White &nbsp;|&nbsp; Size: US 9.5 &nbsp;|&nbsp; Qty: 1</span>
              </div>
              <div class="tracker-item-price">$100.00</div>
            </div>

            <div class="tracker-item-row">
              <img src="assets/images/products/trendy_brown_coat.jpg" alt="Trendy Overcoat" class="tracker-item-thumb">
              <div class="tracker-item-meta">
                <strong>Trendy Brown Wool Winter Overcoat</strong>
                <span>Color: Chestnut Brown &nbsp;|&nbsp; Size: L &nbsp;|&nbsp; Qty: 1</span>
              </div>
              <div class="tracker-item-price">$75.00</div>
            </div>

            <div class="tracker-item-row">
              <img src="assets/images/products/black_headphones.jpg" alt="JBL Headphones" class="tracker-item-thumb">
              <div class="tracker-item-meta">
                <strong>JBL T450BT Wireless Noise-Cancelling Headphones</strong>
                <span>Color: Stealth Black &nbsp;|&nbsp; Edition: Pro &nbsp;|&nbsp; Qty: 1</span>
              </div>
              <div class="tracker-item-price">$104.00</div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="tracker-action-row">
            <button class="tracker-action-btn tracker-btn-primary" onclick="closeOrderHistoryModal(); openTrackOrderModal('#UPC-84920');">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              <span>Live Shipment Status</span>
            </button>
            <button class="tracker-action-btn tracker-btn-outline" onclick="downloadSampleInvoice('#UPC-84920');">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              <span>Download Tax Invoice (PDF)</span>
            </button>
          </div>
        </div>
      `;
    }

    if (orderHistoryModal && orderHistoryOverlay) {
      orderHistoryModal.style.display = 'block';
      orderHistoryOverlay.style.display = 'block';
      setTimeout(() => {
        orderHistoryModal.classList.add('active');
        orderHistoryOverlay.classList.add('active');
      }, 10);
    }
  }

  // Official Tax Invoice Generator & PDF Printer
  function downloadSampleInvoice(orderId = '#UPC-84920') {
    const custName = currentUser ? currentUser.name : 'Alex Johnson';
    const custEmail = currentUser ? currentUser.email : 'alex.johnson@example.com';
    const custPhone = currentUser && currentUser.phone ? currentUser.phone : '+1 (555) 382-9102';
    const custAddress = (currentUser && currentUser.addresses && currentUser.addresses[0]) ? `${currentUser.addresses[0].street}, ${currentUser.addresses[0].city}` : '8502 Preston Rd, Suite 4B, Inglewood, CA 90301';
    const invoiceDate = 'August 22, 2026';
    const invoiceNum = 'INV-' + (orderId.replace('#', '') || 'UPC-84920');

    const invoiceHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tax Invoice ${invoiceNum} - Upcomer Inc.</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background: #f8fafc; color: #0f172a; padding: 32px 20px; }
    .invoice-wrapper { max-width: 820px; margin: 0 auto; background: #ffffff; padding: 48px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
    .invoice-header { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 24px; border-bottom: 2px solid #00e53a; margin-bottom: 28px; }
    .brand-logo { font-size: 30px; font-weight: 900; color: #0f172a; letter-spacing: -0.8px; }
    .brand-logo span { color: #00e53a; }
    .company-meta { font-size: 12px; color: #64748b; margin-top: 4px; line-height: 1.5; }
    .invoice-tag { text-align: right; }
    .invoice-tag h2 { font-size: 20px; font-weight: 800; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px; }
    .invoice-tag .inv-number { font-size: 14px; font-weight: 700; color: #059669; margin-top: 4px; }
    .status-badge { display: inline-block; background: #ecfdf5; color: #059669; font-weight: 800; font-size: 11px; padding: 4px 12px; border-radius: 9999px; border: 1px solid #a7f3d0; margin-top: 8px; }
    .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 32px; background: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid #f1f5f9; font-size: 13px; }
    .meta-col h4 { font-size: 11px; text-transform: uppercase; color: #64748b; letter-spacing: 0.8px; margin-bottom: 8px; font-weight: 800; }
    .meta-col p { line-height: 1.6; color: #1e293b; }
    .items-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; font-size: 13.5px; }
    .items-table th { background: #0f172a; color: #ffffff; padding: 12px 14px; text-align: left; font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
    .items-table th:first-child { border-top-left-radius: 8px; }
    .items-table th:last-child { border-top-right-radius: 8px; text-align: right; }
    .items-table td { padding: 14px; border-bottom: 1px solid #f1f5f9; color: #334155; }
    .items-table td:last-child { text-align: right; font-weight: 700; color: #0f172a; }
    .item-title { font-weight: 700; color: #0f172a; display: block; margin-bottom: 2px; }
    .item-sub { font-size: 12px; color: #64748b; }
    .totals-wrapper { display: flex; justify-content: flex-end; margin-bottom: 36px; }
    .totals-table { width: 320px; font-size: 13.5px; }
    .totals-row { display: flex; justify-content: space-between; padding: 6px 0; color: #64748b; }
    .totals-row strong { color: #0f172a; }
    .totals-row.grand-total { border-top: 2px solid #0f172a; padding-top: 10px; margin-top: 8px; font-size: 17px; font-weight: 900; color: #0f172a; }
    .totals-row.grand-total strong { color: #059669; }
    .invoice-footer { border-top: 1px solid #e2e8f0; padding-top: 20px; display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: #94a3b8; }
    .print-actions { text-align: center; margin-bottom: 20px; }
    .btn-print { background: #00e53a; color: #0f172a; font-weight: 800; font-size: 14px; padding: 12px 28px; border-radius: 9999px; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 14px rgba(0,229,58,0.3); }
    @media print {
      body { background: #fff; padding: 0; }
      .invoice-wrapper { box-shadow: none; border: none; padding: 0; width: 100%; max-width: 100%; }
      .print-actions { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="print-actions">
    <button class="btn-print" onclick="window.print();">🖨️ Print / Save as PDF</button>
  </div>
  <div class="invoice-wrapper">
    <div class="invoice-header">
      <div>
        <div class="brand-logo">up<span>comer</span></div>
        <div class="company-meta">
          Upcomer Technologies Inc. • GSTIN: 27AABCT3518Q1ZY<br>
          100 Enterprise Way, Suite 500, Silicon Valley, CA<br>
          support@upcomer.com • 1-800-592-UPCOMER
        </div>
      </div>
      <div class="invoice-tag">
        <h2>TAX INVOICE</h2>
        <div class="inv-number">${invoiceNum}</div>
        <div class="company-meta">Date: ${invoiceDate}</div>
        <span class="status-badge">✓ PAYMENT CONFIRMED</span>
      </div>
    </div>

    <div class="meta-grid">
      <div class="meta-col">
        <h4>Billed & Shipped To:</h4>
        <p><strong>${custName}</strong><br>
        ${custAddress}<br>
        Email: ${custEmail}<br>
        Phone: ${custPhone}</p>
      </div>
      <div class="meta-col">
        <h4>Order & Shipping Details:</h4>
        <p><strong>Order ID:</strong> ${orderId}<br>
        <strong>Payment:</strong> Apple Pay / Card (•••• 4242)<br>
        <strong>Carrier:</strong> Upcomer Express Air (#UP-992014881)<br>
        <strong>Shipping Method:</strong> Guaranteed Priority 2-Day</p>
      </div>
    </div>

    <table class="items-table">
      <thead>
        <tr>
          <th>Description</th>
          <th style="text-align:center;">Qty</th>
          <th style="text-align:right;">Unit Price</th>
          <th style="text-align:right;">Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <span class="item-title">Nike Air Max Athletic Running Sneakers</span>
            <span class="item-sub">Variant: Triple White | Size: US 9.5 (EU 43)</span>
          </td>
          <td style="text-align:center;">1</td>
          <td style="text-align:right;">$100.00</td>
          <td>$100.00</td>
        </tr>
        <tr>
          <td>
            <span class="item-title">Trendy Brown Wool Winter Overcoat</span>
            <span class="item-sub">Variant: Chestnut Brown | Size: L</span>
          </td>
          <td style="text-align:center;">1</td>
          <td style="text-align:right;">$75.00</td>
          <td>$75.00</td>
        </tr>
        <tr>
          <td>
            <span class="item-title">JBL T450BT Wireless Noise-Cancelling Headphones</span>
            <span class="item-sub">Variant: Stealth Black | Edition: Pro Series</span>
          </td>
          <td style="text-align:center;">1</td>
          <td style="text-align:right;">$104.00</td>
          <td>$104.00</td>
        </tr>
      </tbody>
    </table>

    <div class="totals-wrapper">
      <div class="totals-table">
        <div class="totals-row">
          <span>Items Subtotal:</span>
          <strong>$279.00</strong>
        </div>
        <div class="totals-row">
          <span>Promo Discount (20% OFF):</span>
          <strong style="color:#10b981;">-$0.00</strong>
        </div>
        <div class="totals-row">
          <span>Express Freight & Handling:</span>
          <strong style="color:#059669;">FREE ($0.00)</strong>
        </div>
        <div class="totals-row">
          <span>Estimated Sales Tax (GST/VAT 5%):</span>
          <strong>$13.95</strong>
        </div>
        <div class="totals-row grand-total">
          <span>Grand Total Paid:</span>
          <strong>$292.95 USD</strong>
        </div>
      </div>
    </div>

    <div class="invoice-footer">
      <div>This is a computer-generated tax invoice and requires no physical signature.</div>
      <div>www.upcomer.com</div>
    </div>
  </div>
</body>
</html>`;

    const printWin = window.open('', '_blank');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(invoiceHTML);
      printWin.document.close();
      setTimeout(() => {
        printWin.focus();
        printWin.print();
      }, 350);
    } else {
      const blob = new Blob([invoiceHTML], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Upcomer_Tax_Invoice_${orderId.replace('#', '')}.html`;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  window.downloadSampleInvoice = downloadSampleInvoice;

  function closeOrderHistoryModal() {
    if (orderHistoryModal && orderHistoryOverlay) {
      orderHistoryModal.classList.remove('active');
      orderHistoryOverlay.classList.remove('active');
      setTimeout(() => {
        orderHistoryModal.style.display = 'none';
        orderHistoryOverlay.style.display = 'none';
      }, 250);
    }
  }

  document.querySelectorAll('.order-track-trigger, #dropdownOrdersBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openOrderHistoryModal();
    });
  });

  if (orderHistoryCloseBtn) orderHistoryCloseBtn.addEventListener('click', closeOrderHistoryModal);
  if (orderHistoryOverlay) orderHistoryOverlay.addEventListener('click', closeOrderHistoryModal);

  /* --------------------------------------------------------------------------
     12. REAL-TIME SEARCH & AUTOCOMPLETE ENGINE
     -------------------------------------------------------------------------- */
  const searchInput = document.getElementById('globalSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const searchPanel = document.getElementById('searchAutocompletePanel');
  const autocompleteList = document.getElementById('autocompleteList');
  const searchCount = document.getElementById('autocompleteResultCount');

  function renderAutocomplete(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      searchPanel.classList.remove('open');
      return;
    }

    let matches = productsDatabase.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) ||
      (p.description && p.description.toLowerCase().includes(q))
    );

    if (currentFilterCategory !== 'all') {
      matches = matches.filter(p => p.category === currentFilterCategory);
    }

    if (searchCount) searchCount.textContent = `${matches.length} Results Found`;

    if (matches.length === 0) {
      autocompleteList.innerHTML = `
        <div style="padding:20px; text-align:center; color:#94a3b8; font-size:13px;">
          No matching products found for "<strong>${query}</strong>"
        </div>
      `;
    } else {
      autocompleteList.innerHTML = matches.slice(0, 6).map(p => `
        <div class="autocomplete-item" data-prod-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" class="autocomplete-thumb">
          <div class="autocomplete-info">
            <h4>${p.name}</h4>
            <div class="meta-row">
              <span class="price">$${p.price.toFixed(2)}</span>
              <span class="cat-pill">${p.category}</span>
            </div>
          </div>
          <button class="autocomplete-add-btn quick-add-btn" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.image}">+ Add</button>
        </div>
      `).join('');
    }

    searchPanel.classList.add('open');
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value;
      if (clearSearchBtn) clearSearchBtn.style.display = q.length > 0 ? 'block' : 'none';
      renderAutocomplete(q);
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchPanel.classList.remove('open');
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        searchPanel.classList.remove('open');
        const q = searchInput.value.trim().toLowerCase();
        if (q) {
          const cards = document.querySelectorAll('.product-card, .mint-prod-card');
          let count = 0;
          cards.forEach(c => {
            const text = c.textContent.toLowerCase();
            if (text.includes(q)) {
              c.style.display = '';
              count++;
            } else {
              c.style.display = 'none';
            }
          });
          const first = document.querySelector('.product-card:not([style*="display: none"])');
          if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearSearchBtn.style.display = 'none';
      searchPanel.classList.remove('open');
      document.querySelectorAll('.product-card, .mint-prod-card').forEach(c => c.style.display = '');
    });
  }

  // Header Search Focus Trigger Button
  document.getElementById('headerSearchFocusBtn')?.addEventListener('click', () => {
    const input = document.getElementById('globalSearchInput');
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // Click on autocomplete item to navigate to detail
  document.addEventListener('click', (e) => {
    const item = e.target.closest('.autocomplete-item');
    if (item && item.dataset.prodId && !e.target.closest('.quick-add-btn')) {
      const prod = productsDatabase.find(p => p.id === item.dataset.prodId);
      if (prod) {
        searchPanel.classList.remove('open');
        loadProductDetail(prod);
        switchView('view-detail');
      }
    }

    if (!e.target.closest('#masterSearchWrapper')) {
      searchPanel?.classList.remove('open');
    }
  });

  // Category Dropdown Filter in Header
  const categoryBtn = document.getElementById('categorySelectBtn');
  const categoryMenu = document.getElementById('categoryOptionsMenu');
  const categoryLabel = document.getElementById('selectedCategoryLabel');

  if (categoryBtn && categoryMenu) {
    categoryBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      categoryMenu.classList.toggle('open');
    });

    document.querySelectorAll('.cat-option').forEach(opt => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('.cat-option').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        currentFilterCategory = opt.dataset.cat;
        if (categoryLabel) categoryLabel.textContent = opt.textContent;
        categoryMenu.classList.remove('open');
        renderAllGrids();
      });
    });

    document.addEventListener('click', () => categoryMenu.classList.remove('open'));
  }

  // Mega Menu & Category Triggers
  document.querySelectorAll('.category-filter-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = trigger.dataset.cat;
      if (cat) {
        currentFilterCategory = cat;
        if (categoryLabel) {
          const matchingOpt = document.querySelector(`.cat-option[data-cat="${cat}"]`);
          if (matchingOpt) categoryLabel.textContent = matchingOpt.textContent;
        }
        renderAllGrids();
        switchView('view-amazon');

        // Smoothly scroll down to the filtered products catalog
        setTimeout(() => {
          const catalogSec = document.getElementById('just-viewed-section') || document.getElementById('top-sellers-section');
          if (catalogSec) {
            catalogSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
      }
    });
  });

  /* --------------------------------------------------------------------------
     13. USER AUTHENTICATION & FORGOT PASSWORD ENGINE
     -------------------------------------------------------------------------- */
  const authModal = document.getElementById('authModal');
  const authOverlay = document.getElementById('authModalOverlay');
  const authCloseBtn = document.getElementById('authCloseBtn');
  const userDropdown = document.getElementById('userDropdownMenu');
  const headerAccountBtn = document.getElementById('headerAccountBtn');

  function openAuthModal(targetTabId = 'signinForm') {
    if (!authModal || !authOverlay) return;
    authModal.style.display = 'block';
    authOverlay.style.display = 'block';
    
    // Switch to targeted tab
    document.querySelectorAll('.auth-tab-btn').forEach(b => {
      if (b.dataset.tab === targetTabId) b.classList.add('active');
      else b.classList.remove('active');
    });
    document.querySelectorAll('.auth-form').forEach(f => {
      if (f.id === targetTabId) f.classList.add('active');
      else f.classList.remove('active');
    });

    // Reset forgot password steps
    const step1 = document.getElementById('forgotStep1');
    const step2 = document.getElementById('forgotStep2');
    if (step1) step1.style.display = 'block';
    if (step2) step2.style.display = 'none';

    setTimeout(() => {
      authModal.classList.add('active');
      authOverlay.classList.add('active');
      const firstInput = document.querySelector(`#${targetTabId} input:not([type="hidden"])`);
      if (firstInput) firstInput.focus();
    }, 50);
  }

  function closeAuthModal() {
    if (!authModal || !authOverlay) return;
    authModal.classList.remove('active');
    authOverlay.classList.remove('active');
    setTimeout(() => {
      authModal.style.display = 'none';
      authOverlay.style.display = 'none';
    }, 250);
  }

  // Header Account Dropdown Toggle
  if (headerAccountBtn) {
    headerAccountBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      userDropdown?.classList.toggle('open');
      headerAccountBtn.closest('.account-menu-wrapper')?.classList.toggle('open');
    });
    document.addEventListener('click', () => {
      userDropdown?.classList.remove('open');
      headerAccountBtn.closest('.account-menu-wrapper')?.classList.remove('open');
    });
  }

  // Wishlist in Dropdown
  document.getElementById('dropdownWishlistBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    userDropdown?.classList.remove('open');
    headerAccountBtn?.closest('.account-menu-wrapper')?.classList.remove('open');
  });

  // Open Auth triggers
  document.querySelectorAll('.open-auth-trigger, #dropdownSigninBtn, #megaMyAccountBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      userDropdown?.classList.remove('open');
      headerAccountBtn?.closest('.account-menu-wrapper')?.classList.remove('open');
      openAuthModal('signinForm');
    });
  });

  if (authCloseBtn) authCloseBtn.addEventListener('click', closeAuthModal);
  if (authOverlay) authOverlay.addEventListener('click', closeAuthModal);

  // Auth Tabs Click
  document.querySelectorAll('.auth-tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      const form = document.getElementById(tab.dataset.tab);
      if (form) {
        form.classList.add('active');
        const firstInput = form.querySelector('input:not([type="hidden"])');
        if (firstInput) firstInput.focus();
      }
    });
  });

  // Switch to Forgot Password from Sign In
  document.getElementById('authForgotTriggerBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    openAuthModal('forgotPassForm');
  });

  // Back to Sign In from Forgot Password
  document.getElementById('forgotBackToLoginLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    openAuthModal('signinForm');
  });

  // Send Reset Verification Code (Forgot Password Step 1)
  document.getElementById('sendResetCodeBtn')?.addEventListener('click', () => {
    const emailInput = document.getElementById('forgotEmail');
    const email = emailInput?.value.trim() || 'alexa@gmail.com';
    if (!email) {
      showToast('Please enter your email address ⚠️');
      return;
    }

    const step1 = document.getElementById('forgotStep1');
    const step2 = document.getElementById('forgotStep2');
    const otpInput = document.getElementById('resetOtpCode');

    if (step1) step1.style.display = 'none';
    if (step2) step2.style.display = 'block';
    if (otpInput) {
      otpInput.value = '784920';
      otpInput.focus();
    }

    showToast(`📩 6-digit reset code sent to ${email}! Code: 784920`);
  });

  // Submit Password Reset Form (Forgot Password Step 2)
  document.getElementById('forgotPassForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const newPass = document.getElementById('resetNewPass')?.value;
    const confirmPass = document.getElementById('resetConfirmPass')?.value;
    const email = document.getElementById('forgotEmail')?.value.trim() || 'alexa@gmail.com';

    if (newPass && confirmPass && newPass !== confirmPass) {
      showToast('Passwords do not match! Please verify.');
      return;
    }

    const name = email.split('@')[0];
    const cleanName = name.charAt(0).toUpperCase() + name.slice(1);
    currentUser = { name: cleanName, email };
    
    updateUserUI();
    closeAuthModal();
    showToast(`Password successfully reset! Welcome back, ${currentUser.name} 🎉`);
  });

  function updateUserUI() {
    const pillBtn = document.getElementById('headerAccountBtn');
    const pillStatus = document.getElementById('headerAccountStatus');
    const pillTitle = document.getElementById('headerAccountTitle');
    const nameLabel = document.getElementById('dropdownUserName');
    const emailLabel = document.getElementById('dropdownUserEmail');
    const welcomeGreeting = document.getElementById('welcomeUserGreeting');
    const welcomeAvatar = document.getElementById('welcomeAvatarIcon');
    const welcomeSub = document.querySelector('.welcome-shortcuts-section .greeting-sub');
    const signinBtn = document.getElementById('dropdownSigninBtn');
    const signoutBtn = document.getElementById('dropdownSignoutBtn');
    const mobileNavName = document.getElementById('mobileNavUserName');
    const mobileNavStatus = document.getElementById('mobileNavUserStatus');

    if (currentUser && currentUser.name) {
      const parts = currentUser.name.trim().split(' ');
      const firstName = parts[0];
      const initials = (parts.length > 1 ? (parts[0][0] + parts[parts.length - 1][0]) : parts[0].slice(0, 2)).toUpperCase();

      if (pillBtn) pillBtn.classList.remove('guest-state');
      if (pillStatus) pillStatus.textContent = `Hello, ${firstName} 👋`;
      if (pillTitle) pillTitle.textContent = 'Account & Orders';
      if (nameLabel) nameLabel.textContent = currentUser.name;
      if (emailLabel) emailLabel.textContent = currentUser.email || 'alex@upcomer.com';
      if (welcomeGreeting) welcomeGreeting.textContent = `Hi, ${firstName}`;
      if (welcomeSub) welcomeSub.textContent = `Personalized recommendations for you`;
      if (welcomeAvatar) {
        welcomeAvatar.innerHTML = `
          <span style="font-weight:900; font-size:15px; color:#10b981; letter-spacing:0.5px;">${initials}</span>
          <span class="online-indicator"></span>
        `;
      }
      if (mobileNavName) mobileNavName.textContent = currentUser.name;
      if (mobileNavStatus) mobileNavStatus.textContent = 'Active Account & Orders →';
      if (signinBtn) signinBtn.style.display = 'none';
      if (signoutBtn) signoutBtn.style.display = 'flex';
    } else {
      if (pillBtn) pillBtn.classList.add('guest-state');
      if (pillStatus) pillStatus.textContent = 'Welcome, Guest';
      if (pillTitle) pillTitle.textContent = 'Sign In / Register';
      if (nameLabel) nameLabel.textContent = 'Guest User';
      if (emailLabel) emailLabel.textContent = 'Sign in to unlock deals';
      if (welcomeGreeting) welcomeGreeting.textContent = 'Welcome, Guest';
      if (welcomeSub) welcomeSub.textContent = 'Sign in for personalized deals & express checkout';
      if (welcomeAvatar) {
        welcomeAvatar.innerHTML = `
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          <span class="online-indicator"></span>
        `;
      }
      if (mobileNavName) mobileNavName.textContent = 'Guest User';
      if (mobileNavStatus) mobileNavStatus.textContent = 'Tap to Sign In / Register →';
      if (signinBtn) signinBtn.style.display = 'flex';
      if (signoutBtn) signoutBtn.style.display = 'none';
    }
    saveState();
  }

  updateUserUI();

  // Sign In Form Submit
  document.getElementById('signinForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const name = email.split('@')[0];
    currentUser = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
    updateUserUI();
    closeAuthModal();
    showToast(`Welcome back, ${currentUser.name}! 👋`);
  });

  // Sign Up Form Submit
  document.getElementById('signupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    currentUser = { name, email };
    updateUserUI();
    closeAuthModal();
    showToast(`Account created for ${name}! Enjoy 25% OFF with code WELCOME25 🎉`);
  });

  // Sign Out
  document.getElementById('dropdownSignoutBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    currentUser = null;
    updateUserUI();
    userDropdown?.classList.remove('open');
    headerAccountBtn?.closest('.account-menu-wrapper')?.classList.remove('open');
    showToast('You have been signed out 👋');
  });

  /* --------------------------------------------------------------------------
     14. ALL DEPARTMENTS MEGA MENU (☰ <-> ✕)
     -------------------------------------------------------------------------- */
  const openDeptsBtn = document.getElementById('openDeptsBtn');
  const deptsMegaMenu = document.getElementById('deptsMegaMenu');

  if (openDeptsBtn && deptsMegaMenu) {
    openDeptsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = deptsMegaMenu.classList.contains('open');
      if (isOpen) {
        deptsMegaMenu.classList.remove('open');
        openDeptsBtn.classList.remove('active');
      } else {
        deptsMegaMenu.classList.add('open');
        openDeptsBtn.classList.add('active');
      }
    });

    document.addEventListener('click', (e) => {
      if (deptsMegaMenu.classList.contains('open')) {
        if (!e.target.closest('#openDeptsBtn') && !e.target.closest('#deptsMegaMenu')) {
          deptsMegaMenu.classList.remove('open');
          openDeptsBtn.classList.remove('active');
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     14.1 MOBILE HAMBURGER NAVIGATION DRAWER LOGIC
     -------------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileNavCloseBtn = document.getElementById('mobileNavCloseBtn');

  function openMobileNavDrawer() {
    if (mobileNavDrawer && mobileNavOverlay) {
      mobileNavDrawer.classList.add('active');
      mobileNavOverlay.classList.add('active');
      if (mobileMenuBtn) mobileMenuBtn.classList.add('active');
    }
  }

  function closeMobileNavDrawer() {
    if (mobileNavDrawer && mobileNavOverlay) {
      mobileNavDrawer.classList.remove('active');
      mobileNavOverlay.classList.remove('active');
      if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (mobileNavDrawer && mobileNavDrawer.classList.contains('active')) {
        closeMobileNavDrawer();
      } else {
        openMobileNavDrawer();
      }
    });
  }

  if (mobileNavCloseBtn) mobileNavCloseBtn.addEventListener('click', closeMobileNavDrawer);
  if (mobileNavOverlay) mobileNavOverlay.addEventListener('click', closeMobileNavDrawer);

  // Close mobile drawer when clicking any link inside it
  document.querySelectorAll('#mobileNavDrawer .view-trigger, #mobileNavDrawer .category-filter-trigger, #mobileNavDrawer .order-track-trigger, #mobileNavDrawer .open-auth-trigger').forEach(el => {
    el.addEventListener('click', () => {
      closeMobileNavDrawer();
    });
  });

  // Mobile drawer wishlist button
  document.getElementById('mobileNavWishlistBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    closeMobileNavDrawer();
    openWishlistDrawer();
  });

  // Mobile drawer theme toggle
  document.getElementById('mobileThemeToggleBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    const current = document.body.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    localStorage.setItem('upcomer_theme', next);
    updateThemeButtonUI(next);
  });

  /* --------------------------------------------------------------------------
     15. DETAIL TABS & REVIEW SUBMISSION
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const pane = document.getElementById(btn.dataset.tab);
      if (pane) pane.classList.add('active');
    });
  });

  // Interactive Star Rating Picker
  const starIcons = document.querySelectorAll('.interactive-star');
  const ratingInput = document.getElementById('reviewRatingSelect');
  const ratingLabel = document.getElementById('starRatingLabel');
  const ratingLabels = {
    1: '1.0 (Poor)',
    2: '2.0 (Below Average)',
    3: '3.0 (Average)',
    4: '4.0 (Very Good)',
    5: '5.0 (Outstanding)'
  };

  if (starIcons.length > 0) {
    function highlightStars(val) {
      starIcons.forEach(s => {
        const sVal = parseInt(s.dataset.val);
        if (sVal <= val) {
          s.classList.add('hovered');
        } else {
          s.classList.remove('hovered');
        }
      });
    }

    function setStars(val) {
      if (ratingInput) ratingInput.value = val;
      if (ratingLabel) ratingLabel.textContent = ratingLabels[val] || `${val}.0`;
      starIcons.forEach(s => {
        const sVal = parseInt(s.dataset.val);
        if (sVal <= val) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });
    }

    starIcons.forEach(star => {
      star.addEventListener('mouseenter', () => {
        const val = parseInt(star.dataset.val);
        highlightStars(val);
        if (ratingLabel) ratingLabel.textContent = ratingLabels[val] || `${val}.0`;
      });

      star.addEventListener('mouseleave', () => {
        starIcons.forEach(s => s.classList.remove('hovered'));
        const currentVal = parseInt(ratingInput?.value) || 5;
        if (ratingLabel) ratingLabel.textContent = ratingLabels[currentVal] || `${currentVal}.0`;
      });

      star.addEventListener('click', () => {
        const val = parseInt(star.dataset.val);
        setStars(val);
      });
    });
  }

  // Write Review Form
  document.getElementById('writeReviewForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = document.getElementById('reviewAuthor').value.trim();
    const rating = parseInt(document.getElementById('reviewRatingSelect').value) || 5;
    const comment = document.getElementById('reviewComment').value.trim();
    const submitBtn = document.getElementById('submitReviewBtn');
    const starsStr = '★'.repeat(rating) + '☆'.repeat(5 - rating);

    const list = document.getElementById('reviewsList');
    if (list) {
      const initials = author.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
      const newReviewBox = document.createElement('div');
      newReviewBox.className = 'review-box';
      newReviewBox.innerHTML = `
        <div class="review-header">
          <div class="reviewer-meta">
            <div class="reviewer-avatar" style="background:#10b981;">${initials}</div>
            <div>
              <strong>${author}</strong>
              <span class="verified-buyer-badge">✓ Verified Buyer</span>
            </div>
          </div>
          <div class="stars" style="color:#f59e0b;">${starsStr}</div>
        </div>
        <p>${comment}</p>
      `;
      list.prepend(newReviewBox);
    }

    const countEl = document.getElementById('tabReviewsCount');
    if (countEl) countEl.textContent = (parseInt(countEl.textContent) || 2) + 1;

    e.target.reset();
    if (ratingInput) ratingInput.value = '5';
    if (ratingLabel) ratingLabel.textContent = '5.0 (Outstanding)';
    starIcons.forEach(s => s.classList.add('active'));

    if (submitBtn) {
      const origText = submitBtn.textContent;
      submitBtn.textContent = '✓ Review Posted Live!';
      submitBtn.style.background = 'linear-gradient(135deg, #059669 0%, #10b981 100%)';
      setTimeout(() => {
        submitBtn.textContent = origText;
        submitBtn.style.background = '';
      }, 2500);
    }
  });

  /* --------------------------------------------------------------------------
     16. THEME TOGGLE (Dark / Light Mode)
     -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('themeToggleBtn');

  function updateThemeButtonUI(theme) {
    const isDark = theme === 'dark';
    document.querySelectorAll('.theme-icon').forEach(icon => {
      icon.textContent = isDark ? '🌙' : '☀️';
    });
    document.querySelectorAll('.theme-text').forEach(text => {
      text.textContent = isDark ? 'Dark Mode' : 'Light Mode';
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.body.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', next);
      localStorage.setItem('upcomer_theme', next);
      updateThemeButtonUI(next);
    });
  }

  /* --------------------------------------------------------------------------
     17. NEWSLETTER FORMS
     -------------------------------------------------------------------------- */
  document.querySelectorAll('#mainNewsletterForm, #mintNewsletterForm, #footerNewsletterForm').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const submitBtn = form.querySelector('button[type="submit"]');
      const successMsg = document.getElementById('newsletterSuccessMsg');
      
      if (input) input.value = '';
      if (submitBtn) {
        const origText = submitBtn.innerHTML;
        submitBtn.innerHTML = '✓ Subscribed!';
        submitBtn.style.background = 'linear-gradient(135deg, #059669 0%, #10b981 100%)';
        setTimeout(() => {
          submitBtn.innerHTML = origText;
          submitBtn.style.background = '';
        }, 3000);
      }
      if (successMsg) {
        successMsg.style.display = 'block';
        setTimeout(() => { successMsg.style.display = 'none'; }, 4000);
      }
    });
  });

  /* --------------------------------------------------------------------------
     18. LIVE ORDER TRACKING MODAL ENGINE
     -------------------------------------------------------------------------- */
  const trackOrderModal = document.getElementById('trackOrderModal');
  const trackOrderOverlay = document.getElementById('trackOrderOverlay');
  const trackOrderCloseBtn = document.getElementById('trackOrderCloseBtn');
  const trackLookupForm = document.getElementById('trackLookupForm');
  const trackResultPanel = document.getElementById('trackResultPanel');

  function openTrackOrderModal(orderId = '#UPC-84920') {
    if (trackOrderModal && trackOrderOverlay) {
      const input = document.getElementById('trackLookupInput');
      if (input && orderId) input.value = orderId;
      renderTrackOrderResult(orderId);
      trackOrderModal.style.display = 'block';
      trackOrderOverlay.style.display = 'block';
      requestAnimationFrame(() => {
        trackOrderModal.classList.add('active');
        trackOrderOverlay.classList.add('active');
      });
    }
  }

  function closeTrackOrderModal() {
    if (trackOrderModal && trackOrderOverlay) {
      trackOrderModal.classList.remove('active');
      trackOrderOverlay.classList.remove('active');
      setTimeout(() => {
        trackOrderModal.style.display = 'none';
        trackOrderOverlay.style.display = 'none';
      }, 150);
    }
  }

  function renderTrackOrderResult(query) {
    if (!trackResultPanel) return;
    const cleanQuery = (query || '#UPC-84920').trim();
    const recName = currentUser ? currentUser.name : 'Customer';
    const recEmail = currentUser ? currentUser.email : 'name@example.com';
    const recAddress = (currentUser && currentUser.addresses && currentUser.addresses[0]) ? `${currentUser.addresses[0].street}, ${currentUser.addresses[0].city}` : '8502 Preston Rd, Suite 4B, Inglewood, ME';

    trackResultPanel.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:1px solid var(--border-light); padding-bottom:10px;">
        <div>
          <strong style="font-size:16px; color:var(--text-main);">Shipment Tracking: ${cleanQuery}</strong>
          <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">Carrier: <strong>FedEx Express Air</strong> • Service: Priority 2-Day</div>
        </div>
        <span class="order-status-tag status-in-transit" style="font-size:12px; padding:4px 10px;">In Transit 🚚</span>
      </div>

      <div class="timeline-stepper" style="margin:20px 0 16px;">
        <div class="t-step active">
          <div class="t-circle">✓</div>
          <span>Order Placed</span>
        </div>
        <div class="t-line active"></div>
        <div class="t-step active">
          <div class="t-circle">✓</div>
          <span>Processing</span>
        </div>
        <div class="t-line active"></div>
        <div class="t-step active">
          <div class="t-circle">🚚</div>
          <span>In Transit</span>
        </div>
        <div class="t-line"></div>
        <div class="t-step">
          <div class="t-circle">🏠</div>
          <span>Delivered</span>
        </div>
      </div>

      <div style="background:var(--bg-card); padding:14px; border-radius:8px; border:1px solid var(--border-light); font-size:13px; line-height:1.6;">
        <div>📍 <strong>Last Checkpoint:</strong> Sorting Facility - Memphis Hub, TN (Aug 21, 2026 - 11:30 AM)</div>
        <div>📦 <strong>Estimated Doorstep Delivery:</strong> Monday, August 24, 2026 by 7:00 PM</div>
        <div>👤 <strong>Recipient:</strong> ${recName} (${recEmail}), 8502 Preston Rd, Inglewood, ME</div>
      </div>
    `;
  }

  document.querySelectorAll('.order-track-trigger, #quickTrackOrderBtn, #dropdownOrdersBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      userDropdown?.classList.remove('open');
      openTrackOrderModal('#UPC-84920');
    });
  });

  if (trackOrderCloseBtn) trackOrderCloseBtn.addEventListener('click', closeTrackOrderModal);
  if (trackOrderOverlay) trackOrderOverlay.addEventListener('click', closeTrackOrderModal);

  // Global Escape key to close any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTrackOrderModal();
      closeUserProfileModal();
      closeAuthModal();
      closeOrderSuccessModal();
      if (typeof closeOrderHistoryModal === 'function') closeOrderHistoryModal();
      if (typeof closeCheckoutModal === 'function') closeCheckoutModal();
      if (typeof closeWishlistDrawer === 'function') closeWishlistDrawer();
      if (typeof closeCartDrawer === 'function') closeCartDrawer();
      if (typeof closeMobileNavDrawer === 'function') closeMobileNavDrawer();
    }
  });

  if (trackLookupForm) {
    trackLookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('trackLookupInput').value.trim();
      renderTrackOrderResult(val || '#UPC-84920');
    });
  }

  /* --------------------------------------------------------------------------
     19. USER PROFILE DASHBOARD MODAL ENGINE
     -------------------------------------------------------------------------- */
  const userProfileModal = document.getElementById('userProfileModal');
  const userProfileOverlay = document.getElementById('userProfileOverlay');
  const userProfileCloseBtn = document.getElementById('userProfileCloseBtn');

  function openUserProfileModal() {
    if (userProfileModal && userProfileOverlay) {
      if (currentUser) {
        const nameInput = document.getElementById('profileFullName');
        const emailInput = document.getElementById('profileEmail');
        if (nameInput) nameInput.value = currentUser.name;
        if (emailInput) emailInput.value = currentUser.email;
      }
      renderProfileOrders();
      userProfileModal.style.display = 'block';
      userProfileOverlay.style.display = 'block';
      setTimeout(() => {
        userProfileModal.classList.add('active');
        userProfileOverlay.classList.add('active');
      }, 10);
    }
  }

  function closeUserProfileModal() {
    if (userProfileModal && userProfileOverlay) {
      userProfileModal.classList.remove('active');
      userProfileOverlay.classList.remove('active');
      setTimeout(() => {
        userProfileModal.style.display = 'none';
        userProfileOverlay.style.display = 'none';
      }, 250);
    }
  }

  function renderProfileOrders() {
    const list = document.getElementById('profileOrdersList');
    if (!list) return;

    list.innerHTML = placedOrders.map(order => `
      <div class="profile-order-card">
        <div class="order-head">
          <div>
            <strong>Order ${order.orderId}</strong>
            <div style="font-size:12px; color:var(--text-muted);">${order.date}</div>
          </div>
          <span class="order-status-tag ${order.status === 'Delivered' ? 'status-delivered' : 'status-in-transit'}">${order.status}</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px; margin-top:8px;">
          <span>${order.itemsCount} items • <strong>Total: $${order.total.toFixed(2)}</strong></span>
          <button class="btn btn-outline" onclick="openTrackOrderModal('${order.orderId}'); closeUserProfileModal();" style="padding:4px 10px; font-size:12px;">Track Shipment 🚚</button>
        </div>
      </div>
    `).join('');
  }

  document.querySelectorAll('#dropdownProfileBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      userDropdown?.classList.remove('open');
      openUserProfileModal();
    });
  });

  if (userProfileCloseBtn) userProfileCloseBtn.addEventListener('click', closeUserProfileModal);
  if (userProfileOverlay) userProfileOverlay.addEventListener('click', closeUserProfileModal);

  // Profile Tab Switching
  document.querySelectorAll('.profile-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.profile-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.profile-tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const targetPane = document.getElementById(btn.dataset.tab);
      if (targetPane) targetPane.classList.add('active');
    });
  });

  // Profile Edit Form Submit
  document.getElementById('profileEditForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('profileFullName').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    const phone = document.getElementById('profilePhone').value.trim();
    currentUser = { name, email, phone };
    updateUserUI();
    saveState();
    closeUserProfileModal();
    showToast('Profile information updated successfully!');
  });

  document.getElementById('profileModalSignoutBtn')?.addEventListener('click', () => {
    currentUser = null;
    updateUserUI();
    closeUserProfileModal();
    showToast('Signed out of profile session 👋');
  });

  // Recent Search Chips Click
  document.querySelectorAll('.search-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.query;
      const input = document.getElementById('globalSearchInput');
      if (input && q) {
        input.value = q;
        input.dispatchEvent(new Event('input'));
        input.focus();
      }
    });
  });

  // Buy Now Global Trigger Handler
  document.addEventListener('click', (e) => {
    const buyBtn = e.target.closest('.buy-now-direct-btn') || e.target.closest('#detailBuyNowBtn') || e.target.closest('#heroBuyNowBtn');
    if (buyBtn) {
      e.preventDefault();
      const prodId = buyBtn.dataset.id || (productsDatabase[currentDetailProductIndex] ? productsDatabase[currentDetailProductIndex].id : 'p4');
      const prod = productsDatabase.find(p => p.id === prodId) || productsDatabase[3];

      // Add to cart if not present
      const existing = cart.find(c => c.name === prod.name);
      if (!existing) {
        cart.push({
          id: 'c_' + Date.now(),
          name: prod.name,
          variant: 'Standard Edition',
          price: prod.price,
          qty: 1,
          img: prod.image
        });
        saveState();
        updateCartUI();
      }

      openCheckoutModal();
    }
  });

  /* --------------------------------------------------------------------------
     20. TOAST NOTIFICATION ENGINE WITH UNDO ACTION
     -------------------------------------------------------------------------- */
  let lastRemovedCartItem = null;

  function showToast(message, allowUndo = false) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    container.innerHTML = '';

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span>${message}</span>
      ${allowUndo ? `<button class="toast-undo-btn" id="toastUndoBtn" style="margin-left:auto; background:var(--color-primary); color:#0f172a; border:none; padding:3px 10px; border-radius:4px; font-weight:800; font-size:12px; cursor:pointer;">Undo</button>` : ''}
    `;
    container.appendChild(toast);

    if (allowUndo) {
      document.getElementById('toastUndoBtn')?.addEventListener('click', () => {
        if (lastRemovedCartItem) {
          cart.push(lastRemovedCartItem);
          lastRemovedCartItem = null;
          updateCartUI();
          showToast('Product restored to cart! 🛒');
        }
      });
    }

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px) scale(0.95)';
      setTimeout(() => toast.remove(), 250);
    }, allowUndo ? 4500 : 2800);
  }

  // Intercept cart removals with confirmation modal and undo toast
  function showConfirmDeleteModal(title, desc, onConfirm) {
    let modal = document.getElementById('globalConfirmDeleteModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'globalConfirmDeleteModal';
      modal.className = 'upcomer-confirm-modal-overlay';
      modal.innerHTML = `
        <div class="upcomer-confirm-modal-card">
          <div class="confirm-modal-icon-wrap">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </div>
          <h3 class="confirm-modal-title" id="globalConfirmTitle">Remove Item?</h3>
          <p class="confirm-modal-desc" id="globalConfirmDesc">Are you sure you want to remove this item?</p>
          <div class="confirm-modal-actions">
            <button type="button" class="confirm-modal-btn confirm-btn-cancel" id="globalConfirmCancelBtn">Cancel</button>
            <button type="button" class="confirm-modal-btn confirm-btn-danger" id="globalConfirmOkBtn">Yes, Remove</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const titleEl = document.getElementById('globalConfirmTitle');
    const descEl = document.getElementById('globalConfirmDesc');
    const cancelBtn = document.getElementById('globalConfirmCancelBtn');
    const okBtn = document.getElementById('globalConfirmOkBtn');

    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.innerHTML = desc;

    const closeModal = () => {
      modal.classList.remove('open');
    };

    cancelBtn.onclick = closeModal;
    modal.onclick = (e) => { if (e.target === modal) closeModal(); };
    okBtn.onclick = () => {
      closeModal();
      if (typeof onConfirm === 'function') onConfirm();
    };

    modal.classList.add('open');
  }

  const origRemoveHandler = (itemId) => {
    const idx = cart.findIndex(i => i.id === itemId);
    if (idx !== -1) {
      const item = cart[idx];
      showConfirmDeleteModal(
        'Remove Product?',
        `Are you sure you want to remove <strong>${item.name}</strong> from your cart?`,
        () => {
          lastRemovedCartItem = item;
          cart.splice(idx, 1);
          updateCartUI();
          showToast(`Removed "${item.name}" from cart`, true);
        }
      );
    }
  };

  document.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.remove-btn:not(.remove-wish-btn)');
    if (removeBtn && removeBtn.dataset.id) {
      e.stopPropagation();
      origRemoveHandler(removeBtn.dataset.id);
    }
  });

  /* --------------------------------------------------------------------------
     21. SHOP BY CATEGORIES INTERACTIVE CAROUSEL SLIDER CONTROLLER
     -------------------------------------------------------------------------- */
  function initCategorySlider() {
    const track = document.getElementById('categorySliderTrack');
    if (!track) return;

    const prevBtn = document.getElementById('catSliderPrevBtn');
    const nextBtn = document.getElementById('catSliderNextBtn');
    const sidePrevBtn = document.getElementById('catSidePrevBtn');
    const sideNextBtn = document.getElementById('catSideNextBtn');
    const progressBar = document.getElementById('categorySliderProgressBar');

    function getScrollStep() {
      const card = track.querySelector('.category-card');
      const cardWidth = card ? card.getBoundingClientRect().width : 185;
      return (cardWidth + 16) * 2; // scroll 2 items at a time
    }

    function scrollTrack(direction) {
      const step = getScrollStep();
      if (direction === 'next') {
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: step, behavior: 'smooth' });
        }
      } else {
        if (track.scrollLeft <= 10) {
          track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: -step, behavior: 'smooth' });
        }
      }
    }

    function updateProgress() {
      if (!progressBar) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) {
        progressBar.style.width = '100%';
        return;
      }
      const percent = Math.min(100, Math.max(15, (track.scrollLeft / maxScroll) * 100));
      progressBar.style.width = `${percent}%`;
    }

    prevBtn?.addEventListener('click', () => scrollTrack('prev'));
    nextBtn?.addEventListener('click', () => scrollTrack('next'));
    sidePrevBtn?.addEventListener('click', () => scrollTrack('prev'));
    sideNextBtn?.addEventListener('click', () => scrollTrack('next'));

    track.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Mouse Drag to Swipe
    let isDown = false;
    let startX = 0;
    let scrollLeftStart = 0;
    let hasMoved = false;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      hasMoved = false;
      track.classList.add('is-dragging');
      startX = e.pageX - track.offsetLeft;
      scrollLeftStart = track.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      if (isDown) {
        isDown = false;
        track.classList.remove('is-dragging');
      }
    });

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      if (Math.abs(walk) > 6) hasMoved = true;
      track.scrollLeft = scrollLeftStart - walk;
    });

    // Prevent accidental click trigger when dragging
    track.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (hasMoved) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      }, true);
    });

    // Gentle Autoplay (pauses on hover)
    let autoPlayTimer = null;
    function startAutoPlay() {
      if (autoPlayTimer) clearInterval(autoPlayTimer);
      autoPlayTimer = setInterval(() => {
        if (!isDown) scrollTrack('next');
      }, 4500);
    }
    function stopAutoPlay() {
      if (autoPlayTimer) clearInterval(autoPlayTimer);
    }

    const container = document.getElementById('categorySliderContainer') || track;
    container.addEventListener('mouseenter', stopAutoPlay);
    container.addEventListener('mouseleave', startAutoPlay);
    container.addEventListener('touchstart', stopAutoPlay, { passive: true });
    container.addEventListener('touchend', startAutoPlay, { passive: true });

    startAutoPlay();
  }

  initCategorySlider();

  window.showToast = showToast;
  window.openTrackOrderModal = openTrackOrderModal;
  window.openUserProfileModal = openUserProfileModal;
});

