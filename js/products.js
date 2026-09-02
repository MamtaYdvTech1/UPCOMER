/**
 * Upcomer Master Centralized Product Dataset & Catalog Engine (js/products.js)
 * Production-quality, single source of truth for all products, categories,
 * filtering, search, sorting, and recommendation systems.
 */

(function (window) {
  'use strict';

  const PRODUCTS = [
    {
      id: 'nike-air-max-001',
      sku: 'NK-AM-001',
      name: 'Nike Air Max Athletic Running Sneakers',
      category: 'Footwear',
      subcategory: 'Running Shoes',
      brand: 'Nike',
      price: 129.99,
      originalPrice: 169.99,
      discount: 24,
      rating: 4.8,
      reviews: 1240,
      stock: 15,
      badge: 'Best Seller',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
      stockSoldPercent: 78,
      image: 'assets/images/products/white_running_sneakers.jpg',
      secondaryImage: 'assets/images/products/black_running_sneakers.jpg',
      images: [
        'assets/images/products/white_running_sneakers.jpg',
        'assets/images/products/tan_sneakers.jpg',
        'assets/images/products/black_running_sneakers.jpg',
        'assets/images/products/red_running_sneakers.jpg'
      ],
      description: 'Engineered for peak performance and all-day casual comfort. Features responsive Max Air cushioning, breathable engineered Flyknit mesh, and a durable traction rubber outsole.',
      features: [
        'Visible Max Air cushioning unit in heel for high-impact absorption',
        'Engineered breathable Flyknit mesh upper with structured overlays',
        'Foam midsole delivers lightweight, resilient cushioning',
        'Waffle-inspired rubber outsole provides multi-surface traction'
      ],
      tags: ['footwear', 'sneakers', 'running', 'nike', 'athletic', 'sports', 'shoes'],
      variantType: 'Size',
      sizes: ['US 7.5', 'US 8.0', 'US 8.5', 'US 9.0', 'US 9.5', 'US 10.0', 'US 10.5', 'US 11.0'],
      colors: [
        { name: 'Triple White', hex: '#ffffff', img: 'assets/images/products/white_running_sneakers.jpg' },
        { name: 'Desert Tan', hex: '#d2b48c', img: 'assets/images/products/tan_sneakers.jpg' },
        { name: 'Stealth Black', hex: '#1e293b', img: 'assets/images/products/black_running_sneakers.jpg' },
        { name: 'Crimson Red', hex: '#ef4444', img: 'assets/images/products/red_running_sneakers.jpg' }
      ],
      specifications: {
        'Upper Material': 'Engineered Flyknit Breathable Mesh',
        'Sole Technology': 'Max Air Dual-Chamber Cushioning',
        'Closure Type': 'Lace-Up Athletic Lock',
        'Weight': '290g (Size 9.5)',
        'Warranty': '1-Year Official Manufacturer Warranty'
      },
      compatibleIds: ['adidas-stealth-runner-003', 'northface-backpack-017', 'rayban-aviator-015']
    },
    {
      id: 'puma-mid-wtr-002',
      sku: 'PM-WTR-002',
      name: 'Puma Mid WTR High-Top Desert Tan Sneakers',
      category: 'Footwear',
      subcategory: 'High-Tops',
      brand: 'Puma',
      price: 89.99,
      originalPrice: 119.99,
      discount: 25,
      rating: 4.7,
      reviews: 620,
      stock: 8,
      badge: 'Flash Deal',
      isBestSeller: false,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 18 * 3600 * 1000).toISOString(),
      stockSoldPercent: 82,
      image: 'assets/images/products/tan_sneakers.jpg',
      secondaryImage: 'assets/images/products/white_running_sneakers.jpg',
      images: [
        'assets/images/products/tan_sneakers.jpg',
        'assets/images/products/white_running_sneakers.jpg',
        'assets/images/products/black_running_sneakers.jpg'
      ],
      description: 'Rugged desert tan aesthetic with padded ankle collar support, shock-dampening rubber midsole, and all-weather urban traction tread for modern streetwear flair.',
      features: [
        'Reinforced high-top collar with plush ankle memory foam',
        'Water-resistant nubuck leather upper construction',
        'Deep-lug vulcanized rubber tread for superior wet-grip',
        'Reinforced metal eyelets and rugged flat laces'
      ],
      tags: ['footwear', 'sneakers', 'high-top', 'puma', 'desert', 'streetwear'],
      variantType: 'Size',
      sizes: ['US 8.0', 'US 8.5', 'US 9.0', 'US 9.5', 'US 10.0', 'US 10.5', 'US 11.0'],
      colors: [
        { name: 'Desert Tan', hex: '#d2b48c', img: 'assets/images/products/tan_sneakers.jpg' },
        { name: 'Triple White', hex: '#ffffff', img: 'assets/images/products/white_running_sneakers.jpg' },
        { name: 'Obsidian Black', hex: '#1e293b', img: 'assets/images/products/black_running_sneakers.jpg' }
      ],
      specifications: {
        'Upper Material': 'Nubuck Leather & Suede Overlays',
        'Outsole': 'High-Grip Vulcanized Rubber',
        'Collar Padding': 'High-Density Memory Foam',
        'Origin': 'Imported'
      },
      compatibleIds: ['nike-air-max-001', 'urban-fleece-hoodie-011', 'northface-backpack-017']
    },
    {
      id: 'adidas-stealth-runner-003',
      sku: 'AD-STR-003',
      name: 'Adidas Stealth Twistfit Prime Runner',
      category: 'Footwear',
      subcategory: 'Running Shoes',
      brand: 'Adidas',
      price: 79.99,
      originalPrice: 105.00,
      discount: 24,
      rating: 4.8,
      reviews: 490,
      stock: 18,
      badge: 'Hot Pick',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 36 * 3600 * 1000).toISOString(),
      stockSoldPercent: 65,
      image: 'assets/images/products/black_running_sneakers.jpg',
      secondaryImage: 'assets/images/products/red_running_sneakers.jpg',
      images: [
        'assets/images/products/black_running_sneakers.jpg',
        'assets/images/products/white_running_sneakers.jpg',
        'assets/images/products/red_running_sneakers.jpg'
      ],
      description: 'Primeknit aerodynamic upper with Boost energy-return technology for limitless responsiveness on road, gym, track, and sidewalk.',
      features: [
        'Full-length Boost midsole delivers explosive energy return',
        'Adaptive Primeknit wrap upper for a sock-like precision fit',
        'Continental™ Rubber outsole for extraordinary traction in wet and dry conditions',
        'Torsion System between heel and forefoot for a stable ride'
      ],
      tags: ['footwear', 'running', 'adidas', 'boost', 'sneakers', 'athletics'],
      variantType: 'Size',
      sizes: ['US 7.5', 'US 8.0', 'US 8.5', 'US 9.0', 'US 9.5', 'US 10.0', 'US 10.5', 'US 11.5'],
      colors: [
        { name: 'Stealth Black', hex: '#1e293b', img: 'assets/images/products/black_running_sneakers.jpg' },
        { name: 'Triple White', hex: '#ffffff', img: 'assets/images/products/white_running_sneakers.jpg' },
        { name: 'Crimson Red', hex: '#ef4444', img: 'assets/images/products/red_running_sneakers.jpg' }
      ],
      specifications: {
        'Midsole': 'Full-Length Boost Energy Capsule Core',
        'Upper': 'Seamless Breathable Primeknit',
        'Drop': '10mm Heel-to-Toe Offset',
        'Weight': '280g'
      },
      compatibleIds: ['nike-air-max-001', 'apple-watch-s9-007', 'northface-backpack-017']
    },
    {
      id: 'jbl-t450bt-004',
      sku: 'JBL-T450-004',
      name: 'JBL T450BT Wireless Noise-Cancelling Headphones',
      category: 'Electronics',
      subcategory: 'Headphones',
      brand: 'JBL',
      price: 139.99,
      originalPrice: 179.99,
      discount: 22,
      rating: 4.9,
      reviews: 1420,
      stock: 22,
      badge: 'Best Seller',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 20 * 3600 * 1000).toISOString(),
      stockSoldPercent: 74,
      image: 'assets/images/products/black_headphones.jpg',
      secondaryImage: 'assets/images/products/blue_headphones.jpg',
      images: [
        'assets/images/products/black_headphones.jpg',
        'assets/images/products/blue_headphones.jpg'
      ],
      description: 'Signature JBL Pure Bass sound with 40-hour battery life, active hybrid noise cancellation, fast USB-C charge, and ultra-plush memory foam earcups.',
      features: [
        'JBL Pure Bass Sound with custom-tuned 32mm dynamic neodymium drivers',
        'Active Noise Cancelling (ANC) blocks out ambient noise and distractions',
        '40-Hour continuous wireless battery life with fast 5-min recharge for 2 hours playback',
        'Multipoint connection lets you effortlessly switch between Bluetooth devices'
      ],
      tags: ['electronics', 'audio', 'headphones', 'bluetooth', 'jbl', 'anc', 'wireless'],
      variantType: 'Edition',
      sizes: ['Standard Wireless', 'Pro Over-Ear Edition', 'Active ANC Deluxe'],
      colors: [
        { name: 'Stealth Black', hex: '#1e293b', img: 'assets/images/products/black_headphones.jpg' },
        { name: 'Ocean Blue', hex: '#2563eb', img: 'assets/images/products/blue_headphones.jpg' }
      ],
      specifications: {
        'Battery Life': 'Up to 40 Hours Playback',
        'Driver Size': '32mm Dynamic Neodymium Drivers',
        'Connectivity': 'Bluetooth 5.3 + 3.5mm Aux Support',
        'Charging': 'USB-C Fast Quick Charge (5m = 2hr)'
      },
      compatibleIds: ['sony-wh1000xm5-006', 'apple-macbook-m3-008', 'apple-watch-s9-007']
    },
    {
      id: 'oculus-vr-005',
      sku: 'OC-VR-005',
      name: 'Nebula VR Pro Next-Gen Spatial Gaming Headset',
      category: 'Gaming',
      subcategory: 'VR Gear',
      brand: 'Oculus',
      price: 299.00,
      originalPrice: 349.00,
      discount: 14,
      rating: 4.9,
      reviews: 4210,
      stock: 7,
      badge: 'Staff Pick',
      isBestSeller: true,
      isDeal: false,
      isTrending: true,
      isNew: true,
      dealEnds: null,
      stockSoldPercent: 88,
      image: 'assets/images/products/vr_headset.jpg',
      secondaryImage: 'assets/images/products/vr_headset.jpg',
      images: [
        'assets/images/products/vr_headset.jpg'
      ],
      description: 'Ultra-high resolution 4K per-eye optics with 6DoF inside-out tracking, integrated spatial 3D audio speakers, and ultra-fast wireless PC streaming capabilities.',
      features: [
        'Dual 4K fast-switch LCD panels with 120Hz refresh rate and wide 110° FOV',
        'Integrated 6DoF inside-out tracking with 4 wide-angle optical cameras',
        'Built-in 3D positional spatial audio with sound-leakage reduction',
        'Snapdragon XR2 Gen 2 platform delivering 2.5x graphic processing speed'
      ],
      tags: ['gaming', 'vr', 'virtual reality', 'oculus', 'headset', 'metaverse', 'tech'],
      variantType: 'Storage',
      sizes: ['128GB Base Edition', '256GB Creator Pro', '512GB Enterprise Studio'],
      colors: [
        { name: 'Titanium Grey', hex: '#64748b', img: 'assets/images/products/vr_headset.jpg' }
      ],
      specifications: {
        'Display': 'Dual 4K Fast-Switch LCD (120Hz)',
        'Tracking': '6DoF Inside-Out 4 Wide Cameras',
        'Audio': '3D Integrated Spatial Stereo Speakers',
        'Weight': '495g Balanced Ergonomic Strap'
      },
      compatibleIds: ['nova-pro-controller-012', 'jbl-t450bt-004', 'apple-macbook-m3-008']
    },
    {
      id: 'sony-wh1000xm5-006',
      sku: 'SN-WH5-006',
      name: 'Sony WH-1000XM5 Studio Wireless ANC Headphones',
      category: 'Electronics',
      subcategory: 'Headphones',
      brand: 'Sony',
      price: 389.00,
      originalPrice: 449.00,
      discount: 13,
      rating: 5.0,
      reviews: 6730,
      stock: 14,
      badge: 'Flagship',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
      stockSoldPercent: 70,
      image: 'assets/images/products/blue_headphones.jpg',
      secondaryImage: 'assets/images/products/black_headphones.jpg',
      images: [
        'assets/images/products/blue_headphones.jpg',
        'assets/images/products/black_headphones.jpg'
      ],
      description: 'Industry-leading noise cancellation engineered with dual V1/QN1 processors and 8 microphones for unmatched crystal-clear voice clarity and Hi-Res acoustic fidelity.',
      features: [
        'Dual-processor architecture with Auto NC Optimizer for precision noise cancellation',
        'Specially engineered 30mm carbon fiber driver unit delivers pristine soundstage',
        '8 beamforming microphones with AI noise reduction for studio-grade calls',
        'Up to 30 hours battery life with USB-PD rapid charging (3 min = 3 hours)'
      ],
      tags: ['electronics', 'audio', 'headphones', 'sony', 'anc', 'noise-cancelling', 'flagship'],
      variantType: 'Color',
      sizes: ['Standard Retail Package', 'Executive Hard Case Travel Bundle'],
      colors: [
        { name: 'Midnight Navy', hex: '#1e3a8a', img: 'assets/images/products/blue_headphones.jpg' },
        { name: 'Stealth Black', hex: '#0f172a', img: 'assets/images/products/black_headphones.jpg' }
      ],
      specifications: {
        'ANC Processors': 'Integrated V1 + HD QN1 Processor',
        'Battery Life': '30 Hours with ANC On (40 Hours ANC Off)',
        'Hi-Res Codecs': 'LDAC, DSEE Extreme AI Audio Upscaling',
        'Microphones': '8 Beamforming Microphones with AI Noise Reduction'
      },
      compatibleIds: ['jbl-t450bt-004', 'apple-macbook-m3-008', 'apple-watch-s9-007']
    },
    {
      id: 'apple-watch-s9-007',
      sku: 'AP-W9-007',
      name: 'Apple Watch Series 9 GPS 45mm Midnight Aluminum',
      category: 'Electronics',
      subcategory: 'Smartwatches',
      brand: 'Apple',
      price: 379.00,
      originalPrice: 429.00,
      discount: 12,
      rating: 4.9,
      reviews: 9400,
      stock: 11,
      badge: 'Best Seller',
      isBestSeller: true,
      isDeal: false,
      isTrending: true,
      isNew: true,
      dealEnds: null,
      stockSoldPercent: 85,
      image: 'assets/images/products/apple_watch.jpg',
      secondaryImage: 'assets/images/products/apple_watch.jpg',
      images: [
        'assets/images/products/apple_watch.jpg'
      ],
      description: 'Double Tap gesture control, brighter 2000-nit Always-On Retina display, on-device Siri, and clinical-grade ECG, temperature sensing, and blood oxygen health tracking.',
      features: [
        'All-new S9 SiP with 4-core Neural Engine enables magic Double Tap gesture',
        '2000 nits Always-On Retina display is 2x brighter in direct sunlight',
        'Advanced health sensors: ECG app, Blood Oxygen, and Wrist Temperature sensing',
        'Crash Detection, Fall Detection, and Emergency SOS for round-the-clock safety'
      ],
      tags: ['electronics', 'smartwatch', 'apple', 'fitness', 'health', 'wearables'],
      variantType: 'Band Size',
      sizes: ['41mm Case S/M', '45mm Case M/L', '45mm Milanese Mesh Loop (+ $49)'],
      colors: [
        { name: 'Midnight Aluminum', hex: '#1e293b', img: 'assets/images/products/apple_watch.jpg' }
      ],
      specifications: {
        'Chipset': 'Apple S9 SiP 64-bit Dual-Core',
        'Display': '2000 nits Always-On OLED Retina Display',
        'Water Resistance': '50m Swimproof (WR50 Rating)',
        'Battery': '18 Hours Normal / 36 Hours Low Power Mode'
      },
      compatibleIds: ['apple-macbook-m3-008', 'nike-air-max-001', 'sony-wh1000xm5-006']
    },
    {
      id: 'apple-macbook-m3-008',
      sku: 'AP-MB-008',
      name: 'Apple MacBook Air 15-inch M3 Space Grey',
      category: 'Electronics',
      subcategory: 'Laptops',
      brand: 'Apple',
      price: 1199.00,
      originalPrice: 1399.00,
      discount: 14,
      rating: 5.0,
      reviews: 3280,
      stock: 6,
      badge: 'Editor Choice',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
      stockSoldPercent: 91,
      image: 'assets/images/products/macbook_laptop.jpg',
      secondaryImage: 'assets/images/products/macbook_laptop.jpg',
      images: [
        'assets/images/products/macbook_laptop.jpg'
      ],
      description: 'Strikingly thin design with M3 chip, up to 18 hours battery life, 15.3-inch Liquid Retina display with 1 billion colors, and MagSafe 3 rapid charging.',
      features: [
        'Apple M3 chip with 8-core CPU and 10-core GPU delivers up to 60% faster speeds',
        '15.3-inch Liquid Retina display with 500 nits brightness and P3 wide color gamut',
        'Fanless, silent design with up to 18 hours of all-day battery life',
        'Six-speaker sound system with Spatial Audio and Force-Cancelling woofers'
      ],
      tags: ['electronics', 'laptops', 'apple', 'macbook', 'computers', 'productivity'],
      variantType: 'Memory & SSD',
      sizes: ['8GB Unified / 256GB SSD', '16GB Unified / 512GB SSD Pro', '24GB Unified / 1TB SSD Max'],
      colors: [
        { name: 'Space Grey', hex: '#475569', img: 'assets/images/products/macbook_laptop.jpg' }
      ],
      specifications: {
        'Processor': 'Apple M3 (8-core CPU, 10-core GPU, 16-core Neural Engine)',
        'Display': '15.3-inch Liquid Retina (2880 x 1864, 500 nits)',
        'Ports': 'MagSafe 3, 2x Thunderbolt / USB 4, 3.5mm Audio Jack',
        'Battery Life': 'Up to 18 Hours Wireless Video / Web'
      },
      compatibleIds: ['sony-wh1000xm5-006', 'northface-backpack-017', 'apple-watch-s9-007']
    },
    {
      id: 'hm-wool-overcoat-009',
      sku: 'HM-WOC-009',
      name: 'Trendy Brown Wool Winter Tailored Overcoat',
      category: 'Fashion',
      subcategory: 'Coats & Jackets',
      brand: 'H&M',
      price: 79.99,
      originalPrice: 109.99,
      discount: 27,
      rating: 4.7,
      reviews: 315,
      stock: 16,
      badge: 'Winter Deal',
      isBestSeller: false,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 28 * 3600 * 1000).toISOString(),
      stockSoldPercent: 62,
      image: 'assets/images/products/trendy_brown_coat.jpg',
      secondaryImage: 'assets/images/products/classy_light_coat.jpg',
      images: [
        'assets/images/products/trendy_brown_coat.jpg',
        'assets/images/products/classy_light_coat.jpg'
      ],
      description: 'Tailored notched lapel collar, premium heavy wool-blend construction, and smooth silk interior lining for effortless cold-weather elegance and warmth.',
      features: [
        'Premium 70% wool blend for exceptional cold-weather thermal insulation',
        'Single-breasted 3-button closure with structured shoulder pads',
        'Full silk polyester inner lining for smooth layering over suits & sweaters',
        'Deep welted hand pockets and an interior secure pocket'
      ],
      tags: ['fashion', 'clothing', 'outerwear', 'coats', 'wool', 'winter', 'hm'],
      variantType: 'Size',
      sizes: ['S (Chest 36)', 'M (Chest 38)', 'L (Chest 40)', 'XL (Chest 44)'],
      colors: [
        { name: 'Chestnut Brown', hex: '#78350f', img: 'assets/images/products/trendy_brown_coat.jpg' },
        { name: 'Oatmeal Beige', hex: '#e2e8f0', img: 'assets/images/products/classy_light_coat.jpg' }
      ],
      specifications: {
        'Composition': '70% Wool, 30% Recycled Polyester',
        'Lining': '100% Satin Polyester',
        'Care': 'Dry Clean Only',
        'Fit': 'Tailored Modern Regular Fit'
      },
      compatibleIds: ['zara-cream-trench-010', 'hermes-leather-wallet-016', 'rayban-aviator-015']
    },
    {
      id: 'zara-cream-trench-010',
      sku: 'ZR-CRT-010',
      name: 'Classy Cream Autumn Belted Trench Coat',
      category: 'Fashion',
      subcategory: 'Coats & Jackets',
      brand: 'Zara',
      price: 159.00,
      originalPrice: 210.00,
      discount: 24,
      rating: 4.9,
      reviews: 2190,
      stock: 8,
      badge: 'Trending',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 15 * 3600 * 1000).toISOString(),
      stockSoldPercent: 84,
      image: 'assets/images/products/classy_light_coat.jpg',
      secondaryImage: 'assets/images/products/trendy_brown_coat.jpg',
      images: [
        'assets/images/products/classy_light_coat.jpg',
        'assets/images/products/trendy_brown_coat.jpg'
      ],
      description: 'Double-breasted tailored wool-blend trench coat featuring tortoiseshell buttons, tie waist sash, storm flap, and water-resistant premium finish.',
      features: [
        'Classic double-breasted silhouette with storm flap and shoulder epaulets',
        'Detachable self-tie waist belt with tortoiseshell buckle for versatile styling',
        'Water-repellent heavy cotton twill exterior prevents rain penetration',
        'Mid-calf length cut for supreme wind protection and modern silhouette'
      ],
      tags: ['fashion', 'clothing', 'outerwear', 'coats', 'women', 'trench', 'zara'],
      variantType: 'Size',
      sizes: ['XS (Extra Small)', 'S (Small)', 'M (Medium)', 'L (Large)', 'XL (Comfort)'],
      colors: [
        { name: 'Classic Cream', hex: '#fdf6e2', img: 'assets/images/products/classy_light_coat.jpg' },
        { name: 'Camel Brown', hex: '#8b5a2b', img: 'assets/images/products/trendy_brown_coat.jpg' }
      ],
      specifications: {
        'Fabric': 'Premium Heavy Cotton Twill & Wool Blend',
        'Belt': 'Detachable Buckle Waist Sash',
        'Pockets': 'Dual Welted Hand Pockets',
        'Length': 'Mid-Calf Elegant Cut'
      },
      compatibleIds: ['hm-wool-overcoat-009', 'hermes-leather-wallet-016', 'rayban-aviator-015']
    },
    {
      id: 'urban-fleece-hoodie-011',
      sku: 'UR-FLH-011',
      name: 'Cozy Oversized Tan Fleece Pullover Hoodie',
      category: 'Fashion',
      subcategory: 'Hoodies & Sweaters',
      brand: 'Urban',
      price: 54.99,
      originalPrice: 75.00,
      discount: 27,
      rating: 4.8,
      reviews: 1250,
      stock: 20,
      badge: 'Popular',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 30 * 3600 * 1000).toISOString(),
      stockSoldPercent: 72,
      image: 'assets/images/products/tan_hoodie.jpg',
      secondaryImage: 'assets/images/products/black_hoodie.jpg',
      images: [
        'assets/images/products/tan_hoodie.jpg',
        'assets/images/products/black_hoodie.jpg',
        'assets/images/products/light_brown_sweater.jpg'
      ],
      description: 'Super-soft heavyweight brushed organic cotton fleece with ribbed cuffs, drop-shoulder relaxed silhouette, and spacious kangaroo pouch pocket.',
      features: [
        '450 GSM ultra-heavyweight organic French terry cotton fleece',
        'Double-layered structured hood with tonal thick cotton drawstrings',
        'Spacious kangaroo front pocket with reinforced bar-tack stitching',
        'Drop-shoulder oversized relaxed modern streetwear fit'
      ],
      tags: ['fashion', 'hoodie', 'apparel', 'streetwear', 'casual', 'fleece', 'tan'],
      variantType: 'Size',
      sizes: ['S (Slim Fit)', 'M (Regular)', 'L (Comfort)', 'XL (Oversized)'],
      colors: [
        { name: 'Desert Tan', hex: '#d2b48c', img: 'assets/images/products/tan_hoodie.jpg' },
        { name: 'Obsidian Black', hex: '#1e293b', img: 'assets/images/products/black_hoodie.jpg' }
      ],
      specifications: {
        'Material': '450 GSM Heavyweight French Terry Cotton',
        'Hood': 'Double-Lined Structured Drawstring Hood',
        'Cuffs': 'Elastic Ribbed Spandex-Infused Cuffs',
        'Care': 'Machine Wash Cold, Hang Dry'
      },
      compatibleIds: ['nike-air-max-001', 'puma-mid-wtr-002', 'northface-backpack-017']
    },
    {
      id: 'nova-pro-controller-012',
      sku: 'NV-CTR-012',
      name: 'Nova Pro RGB Wireless Esports Gamepad',
      category: 'Gaming',
      subcategory: 'Controllers',
      brand: 'Nova',
      price: 64.99,
      originalPrice: 89.99,
      discount: 28,
      rating: 4.8,
      reviews: 1850,
      stock: 12,
      badge: 'Flash Deal',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 10 * 3600 * 1000).toISOString(),
      stockSoldPercent: 86,
      image: 'assets/images/products/gaming_controller.jpg',
      secondaryImage: 'assets/images/products/gaming_controller.jpg',
      images: [
        'assets/images/products/gaming_controller.jpg'
      ],
      description: 'Hall effect magnetic drift-free joysticks, mechanical micro-switch triggers, customizable RGB light ring, and 2.4GHz ultra-low latency wireless multi-platform connectivity.',
      features: [
        'Hall-effect non-contact magnetic joysticks eliminate stick drift forever',
        'Tactile mechanical switches on D-pad and ABXY buttons with 0.3mm actuation',
        '4 remappable rear macro paddles for tournament-grade control',
        'Multi-platform support: PC, Xbox, PlayStation 5, Switch, Android & iOS'
      ],
      tags: ['gaming', 'controller', 'gamepad', 'esports', 'rgb', 'nova', 'pc'],
      variantType: 'Platform Bundle',
      sizes: ['Universal PC / Xbox / PS5', 'Pro Tournament Travel Bundle (+ $19)'],
      colors: [
        { name: 'Phantom Black', hex: '#0f172a', img: 'assets/images/products/gaming_controller.jpg' }
      ],
      specifications: {
        'Polling Rate': '1000Hz (1ms Ultra-Low Latency Wireless)',
        'Battery': '1200mAh Lithium Ion (25h Continuous Play)',
        'Sensors': 'Hall Effect Magnetic Anti-Drift Joysticks',
        'Customization': '4 Programmable Back Paddles + RGB Zone'
      },
      compatibleIds: ['oculus-vr-005', 'jbl-t450bt-004', 'apple-macbook-m3-008']
    },
    {
      id: 'aura-espresso-013',
      sku: 'AR-ESP-013',
      name: 'Aura Stainless Steel Espresso Machine & Steam Frother',
      category: 'Home & Kitchen',
      subcategory: 'Kitchen Appliances',
      brand: 'Aura',
      price: 249.00,
      originalPrice: 299.00,
      discount: 17,
      rating: 4.9,
      reviews: 980,
      stock: 5,
      badge: 'Best Seller',
      isBestSeller: true,
      isDeal: false,
      isTrending: true,
      isNew: false,
      dealEnds: null,
      stockSoldPercent: 92,
      image: 'assets/images/products/espresso_machine.jpg',
      secondaryImage: 'assets/images/products/espresso_machine.jpg',
      images: [
        'assets/images/products/espresso_machine.jpg'
      ],
      description: '15-bar Italian high pressure extraction pump, integrated thermo-block heating, and manual microfoam steam wand for barista-quality authentic espressos, lattes and cappuccinos.',
      features: [
        '15-Bar Italian high-pressure pump extracts rich, golden crema and deep aroma',
        'Rapid thermo-block system heats water to optimal 93°C extraction in 35 seconds',
        'Commercial-style manual steam wand creates silky microfoam for latte art',
        'Removable 1.8L BPA-free transparent water reservoir and heated top cup warmer'
      ],
      tags: ['home', 'kitchen', 'coffee', 'espresso', 'barista', 'appliances', 'aura'],
      variantType: 'Finish',
      sizes: ['Brushed Stainless Steel', 'Matte Cast Black Edition'],
      colors: [
        { name: 'Brushed Steel', hex: '#94a3b8', img: 'assets/images/products/espresso_machine.jpg' }
      ],
      specifications: {
        'Pump Pressure': '15 Bar Italian High-Pressure Pump',
        'Water Tank': '1.8L Removable Transparent Reservoir',
        'Power': '1350W Rapid Thermo-Block System',
        'Accessories': 'Portafilter, Single/Double Baskets, Tamper/Scoop'
      },
      compatibleIds: ['air-fryer-pro-021', 'loreal-peptide-serum-014']
    },
    {
      id: 'loreal-peptide-serum-014',
      sku: 'LR-SER-014',
      name: 'Aurora Luxe Luxury Skincare & Anti-Aging Serum Set',
      category: 'Beauty',
      subcategory: 'Skincare',
      brand: 'Loreal',
      price: 49.99,
      originalPrice: 69.99,
      discount: 28,
      rating: 4.8,
      reviews: 1640,
      stock: 25,
      badge: 'Beauty Choice',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 40 * 3600 * 1000).toISOString(),
      stockSoldPercent: 76,
      image: 'assets/images/products/beauty_set.jpg',
      secondaryImage: 'assets/images/products/beauty_set.jpg',
      images: [
        'assets/images/products/beauty_set.jpg'
      ],
      description: 'Clinically proven multi-peptide matrix with pure hyaluronic acid and botanical ceramides that visibly restores elasticity, diminishes fine lines, and delivers radiant glow.',
      features: [
        'Tri-Peptide matrix stimulates collagen synthesis to restore firmness and bounce',
        'Triple-molecular Hyaluronic Acid penetrates multiple epidermal layers for 48h hydration',
        'Formulated with organic rosehip seed oil and vitamin B5 for barrier repair',
        '100% cruelty-free, fragrance-free, paraben-free and dermatologist tested'
      ],
      tags: ['beauty', 'skincare', 'serum', 'anti-aging', 'organic', 'loreal', 'luxury'],
      variantType: 'Size',
      sizes: ['30ml Daily Dropper', '50ml Value Jar', 'VIP 3-Piece Gift Box (+ $25)'],
      colors: [
        { name: 'Original Formula', hex: '#fdf2f8', img: 'assets/images/products/beauty_set.jpg' }
      ],
      specifications: {
        'Key Ingredients': 'Matrixyl 3000, Multi-Molecular HA, Vitamin B5, Ceramides',
        'Skin Type': 'Suitable for All Sensitive Skin Types',
        'Volume': '50ml / 1.7 fl oz',
        'Cruelty Free': '100% Vegan & Leaping Bunny Certified'
      },
      compatibleIds: ['rayban-aviator-015', 'zara-cream-trench-010']
    },
    {
      id: 'rayban-aviator-015',
      sku: 'RB-AV-015',
      name: 'Ray-Ban Classic Gold Aviator Polarized Sunglasses',
      category: 'Fashion',
      subcategory: 'Accessories',
      brand: 'Ray-Ban',
      price: 169.00,
      originalPrice: 215.00,
      discount: 21,
      rating: 4.9,
      reviews: 2120,
      stock: 14,
      badge: 'Classic',
      isBestSeller: true,
      isDeal: false,
      isTrending: true,
      isNew: false,
      dealEnds: null,
      stockSoldPercent: 81,
      image: 'assets/images/products/sunglasses.jpg',
      secondaryImage: 'assets/images/products/sunglasses.jpg',
      images: [
        'assets/images/products/sunglasses.jpg'
      ],
      description: 'Timeless aviator styling with 100% UV400 polarized crystal lenses, gold metal alloy frame, and adjustable comfort silicone nose pads.',
      features: [
        'Crystal glass polarized lenses block 99.9% of reflective glare',
        'Corrosion-resistant gold electroplated metal alloy frame construction',
        'Self-adjusting soft silicone nose pads for tailored all-day comfort',
        'Includes genuine hand-stitched leather snap case and microfiber cleaning cloth'
      ],
      tags: ['fashion', 'accessories', 'eyewear', 'sunglasses', 'ray-ban', 'polarized', 'luxury'],
      variantType: 'Lens Size',
      sizes: ['Standard 55mm', 'Large 58mm', 'XL 62mm Aviator'],
      colors: [
        { name: 'Classic Gold & Green Lens', hex: '#eab308', img: 'assets/images/products/sunglasses.jpg' }
      ],
      specifications: {
        'Lens Protection': '100% UVA/UVB Filter (Category 3 Polarized)',
        'Frame Material': 'Corrosion-Resistant Metal Alloy',
        'Temple Length': '140mm',
        'Case Included': 'Genuine Leather Snap Case + Microfiber Cloth'
      },
      compatibleIds: ['hermes-leather-wallet-016', 'hm-wool-overcoat-009', 'zara-cream-trench-010']
    },
    {
      id: 'hermes-leather-wallet-016',
      sku: 'HM-WL-016',
      name: 'Genuine Italian Leather Classic RFID Bifold Wallet',
      category: 'Fashion',
      subcategory: 'Accessories',
      brand: 'Hermes',
      price: 59.00,
      originalPrice: 79.00,
      discount: 25,
      rating: 4.9,
      reviews: 1840,
      stock: 19,
      badge: 'Best Seller',
      isBestSeller: true,
      isDeal: true,
      isTrending: false,
      isNew: false,
      dealEnds: new Date(Date.now() + 22 * 3600 * 1000).toISOString(),
      stockSoldPercent: 68,
      image: 'assets/images/products/leather_wallet.jpg',
      secondaryImage: 'assets/images/products/leather_wallet.jpg',
      images: [
        'assets/images/products/leather_wallet.jpg'
      ],
      description: 'Handcrafted full-grain Italian leather with RFID-blocking shielding layer, 8 card slots, dual cash compartment, and precision double stitching.',
      features: [
        '100% full-grain vegetable-tanned Italian cowhide leather that ages with a rich patina',
        'Built-in 13.56 MHz RFID blocking layer protects credit cards from digital theft',
        '8 dedicated card slots, 2 hidden slip pockets, and dual full-size billfold compartments',
        'Slim profile engineered to slide effortlessly into front or back pockets'
      ],
      tags: ['fashion', 'accessories', 'leather', 'wallet', 'rfid', 'hermes', 'menswear'],
      variantType: 'Style',
      sizes: ['Slim Bifold Edition', 'RFID Passport Multi-Card', 'Executive Zippered Case'],
      colors: [
        { name: 'Classic Tan Brown', hex: '#8b5a2b', img: 'assets/images/products/leather_wallet.jpg' }
      ],
      specifications: {
        'Leather': '100% Full-Grain Vegetable-Tanned Italian Cowhide',
        'Security': '13.56 MHz RFID Blocking Layer',
        'Capacity': '8 Card Slots, 2 Slip Pockets, 2 Billfolds',
        'Dimensions': '11.5cm x 9.5cm x 1.5cm'
      },
      compatibleIds: ['rayban-aviator-015', 'hm-wool-overcoat-009', 'northface-backpack-017']
    },
    {
      id: 'northface-backpack-017',
      sku: 'NF-BP-017',
      name: 'Summit Waterproof Tactical 16-inch Laptop Backpack',
      category: 'Fashion',
      subcategory: 'Bags & Luggage',
      brand: 'North Face',
      price: 74.99,
      originalPrice: 99.00,
      discount: 24,
      rating: 4.8,
      reviews: 980,
      stock: 17,
      badge: 'Adventure',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 32 * 3600 * 1000).toISOString(),
      stockSoldPercent: 75,
      image: 'assets/images/products/blue_backpack.jpg',
      secondaryImage: 'assets/images/products/black_backpack.jpg',
      images: [
        'assets/images/products/blue_backpack.jpg',
        'assets/images/products/black_backpack.jpg'
      ],
      description: 'Durable water-repellent ballistic nylon with padded 16-inch laptop compartment, luggage pass-through strap, and ergonomic airflow back support system.',
      features: [
        '1000D Cordura ballistic waterproof nylon with weather-sealed YKK AquaGuard zippers',
        'Suspended fleece-lined laptop sleeve fits up to 16-inch MacBook Pro / gaming laptops',
        'Breathable mesh back panel and contoured shoulder straps for weight distribution',
        'Luggage trolley pass-through strap and dual expandable water bottle side pockets'
      ],
      tags: ['fashion', 'bags', 'backpack', 'travel', 'laptop', 'north-face', 'waterproof'],
      variantType: 'Capacity',
      sizes: ['20L Daily Commuter', '30L Tactical Pro', '40L Expedition Pack'],
      colors: [
        { name: 'Navy Blue', hex: '#1e3a8a', img: 'assets/images/products/blue_backpack.jpg' },
        { name: 'Stealth Black', hex: '#1e293b', img: 'assets/images/products/black_backpack.jpg' }
      ],
      specifications: {
        'Material': '1000D Cordura Waterproof Ballistic Nylon',
        'Laptop Pocket': 'Suspended Padded Sleeve (Fits up to 16-inch)',
        'Zippers': 'YKK Weather-Sealed AquaGuard',
        'Dimensions': '48cm x 32cm x 18cm'
      },
      compatibleIds: ['apple-macbook-m3-008', 'nike-air-max-001', 'hermes-leather-wallet-016']
    },
    {
      id: 'air-fryer-pro-021',
      sku: 'AR-AF-021',
      name: 'Pro-Chef Digital Rapid-Air Vortex Air Fryer 6L',
      category: 'Home & Kitchen',
      subcategory: 'Kitchen Appliances',
      brand: 'Aura',
      price: 119.00,
      originalPrice: 159.00,
      discount: 25,
      rating: 4.8,
      reviews: 1490,
      stock: 10,
      badge: 'Flash Deal',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 16 * 3600 * 1000).toISOString(),
      stockSoldPercent: 83,
      image: 'assets/images/products/air_fryer.jpg',
      secondaryImage: 'assets/images/products/air_fryer.jpg',
      images: [
        'assets/images/products/air_fryer.jpg'
      ],
      description: '360-degree rapid cyclonic air circulation technology delivers 85% less oil with restaurant-crisp texture, 8 one-touch cooking presets, and ceramic nonstick basket.',
      features: [
        'Vortex 360° rapid heat convection cooks food 30% faster with 85% less oil',
        '8 one-touch digital smart presets: Fries, Steak, Chicken, Shrimp, Fish, Pizza, Cake, Dehydrate',
        'Spacious 6.0-quart capacity easily accommodates a whole 5lb chicken or 2lb of fries',
        'Dishwasher-safe non-stick ceramic basket with auto-pause shake reminder'
      ],
      tags: ['home', 'kitchen', 'cooking', 'air-fryer', 'appliances', 'healthy', 'aura'],
      variantType: 'Capacity',
      sizes: ['4.5L Family Size', '6.0L Pro Vortex XL', '8.5L Dual Basket Chef'],
      colors: [
        { name: 'Matte Obsidian', hex: '#0f172a', img: 'assets/images/products/air_fryer.jpg' }
      ],
      specifications: {
        'Capacity': '6.0 Liters (Feeds 4-6 People)',
        'Temperature Range': '80°C - 200°C (175°F - 400°F)',
        'Power': '1700W High Efficiency Vortex Element',
        'Basket': 'Dishwasher-Safe Ceramic Non-Stick Coating'
      },
      compatibleIds: ['aura-espresso-013']
    },
    {
      id: 'vivo-x300-ultra-022',
      sku: 'VV-X300-022',
      name: 'vivo X300 Ultra 5G (Lilac Purple, 16GB RAM, 512GB Storage, 200MP Zeiss Telephoto)',
      category: 'Electronics',
      subcategory: 'Smartphones',
      brand: 'vivo',
      price: 899.99,
      originalPrice: 1199.99,
      discount: 25,
      rating: 4.8,
      reviews: 890,
      stock: 12,
      badge: 'Flash Deal',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 28 * 3600 * 1000).toISOString(),
      stockSoldPercent: 76,
      image: 'assets/images/products/vivo_x300_phone.jpg',
      secondaryImage: 'assets/images/products/vivo_x300_phone.jpg',
      images: ['assets/images/products/vivo_x300_phone.jpg'],
      description: 'Flagship mobile photography beast featuring 200MP Zeiss APO Telephoto, Snapdragon 8 Gen 3 processor, 6.78-inch 1.5K 120Hz AMOLED, and 5400mAh 100W FlashCharge.',
      features: [
        '200MP Zeiss APO Telephoto camera with industry-leading low-light night optics',
        'Snapdragon 8 Gen 3 flagship AI 4nm high-performance chipset',
        '6.78-inch 1.5K 120Hz LTPO AMOLED with 3000-nit ultra-bright peak display',
        '5400mAh BlueOcean battery with 100W Dual-Cell Ultra FlashCharge'
      ],
      tags: ['electronics', 'smartphone', 'vivo', '5g', 'zeiss', 'camera', 'flagship', 'purple'],
      variantType: 'Color / Storage',
      sizes: ['12GB + 256GB', '16GB + 512GB (+ $100)', '16GB + 1TB Pro (+ $200)'],
      colors: [
        { name: 'Lilac Purple', hex: '#c084fc', img: 'assets/images/products/vivo_x300_phone.jpg' }
      ],
      specifications: {
        'Processor': 'Qualcomm Snapdragon 8 Gen 3 (4nm TSMC)',
        'Camera': '200MP Zeiss Telephoto + 50MP Sony LYT-900 Main + 50MP Ultra-Wide',
        'Display': '6.78-inch 120Hz LTPO AMOLED (3000 nits)',
        'Battery': '5400mAh with 100W FlashCharge + 50W Wireless'
      },
      compatibleIds: ['sony-wh1000xm5-006', 'jbl-t450bt-004']
    },
    {
      id: 'samsung-galaxy-s25-023',
      sku: 'SM-S25U-023',
      name: 'Samsung Galaxy S25 Ultra 5G AI Smartphone (512GB Titanium, Galaxy AI, S-Pen)',
      category: 'Electronics',
      subcategory: 'Smartphones',
      brand: 'Samsung',
      price: 1099.99,
      originalPrice: 1399.99,
      discount: 21,
      rating: 4.9,
      reviews: 1450,
      stock: 15,
      badge: 'Best Seller',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
      stockSoldPercent: 88,
      image: 'assets/images/products/samsung_s25_phone.jpg',
      secondaryImage: 'assets/images/products/samsung_s25_phone.jpg',
      images: ['assets/images/products/samsung_s25_phone.jpg'],
      description: 'The pinnacle of smartphone innovation. Grade 5 Titanium frame with embedded S-Pen, 200MP Quad Telephoto camera system, and next-generation on-device Galaxy AI assistant.',
      features: [
        'Built-in S-Pen for precision note-taking, sketching, and remote camera control',
        'Next-Gen Galaxy AI: Live call translation, Circle to Search, and Photo Assist',
        '6.8-inch Dynamic AMOLED 2X flat display with Corning Gorilla Armor anti-reflective glass',
        '5000mAh battery with AI-driven adaptive power management'
      ],
      tags: ['electronics', 'samsung', 'galaxy', 'smartphone', 's25', 'ai', '5g', 'titanium'],
      variantType: 'Storage',
      sizes: ['256GB Titanium Gray', '512GB Titanium Black', '1TB Titanium Violet'],
      colors: [
        { name: 'Titanium Gray', hex: '#64748b', img: 'assets/images/products/samsung_s25_phone.jpg' }
      ],
      specifications: {
        'Processor': 'Snapdragon 8 Gen 3 for Galaxy',
        'Camera': '200MP Main + 50MP 5x Telephoto + 10MP 3x Telephoto + 12MP Ultra-Wide',
        'Frame': 'Grade 5 Aerospace-Grade Titanium',
        'Display': '6.8-inch QHD+ Dynamic AMOLED 2X (2600 nits)'
      },
      compatibleIds: ['sony-wh1000xm5-006', 'samsung-galaxy-watch-025']
    },
    {
      id: 'xgimi-horizon-projector-024',
      sku: 'XG-HZ-024',
      name: 'XGIMI Horizon S Max 4K Home Cinema Projector (3100 ISO Lumens, Dual Laser)',
      category: 'Electronics',
      subcategory: 'Home Entertainment',
      brand: 'XGIMI',
      price: 1299.00,
      originalPrice: 1699.00,
      discount: 24,
      rating: 4.8,
      reviews: 420,
      stock: 6,
      badge: 'Limited Deal',
      isBestSeller: false,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 20 * 3600 * 1000).toISOString(),
      stockSoldPercent: 70,
      image: 'assets/images/products/xgimi_projector.jpg',
      secondaryImage: 'assets/images/products/xgimi_projector.jpg',
      images: ['assets/images/products/xgimi_projector.jpg'],
      description: 'Transform any room into a true IMAX Enhanced 4K theater with 3100 ISO lumens dual-light laser system, Harman Kardon integrated audio, and intelligent screen adaptation ISA 5.0.',
      features: [
        'True 4K UHD resolution with IMAX Enhanced certification and Dolby Vision HDR',
        'Dual-Light 2.0 Laser-LED hybrid engine delivering 3100 ISO Lumens peak brightness',
        'Harman Kardon custom spatial acoustics with dual 12W woofers and DTS-HD support',
        'Intelligent Screen Adaptation ISA 5.0: Auto-focus, auto-keystone, and obstacle avoidance'
      ],
      tags: ['electronics', 'projector', '4k', 'imax', 'home-theater', 'xgimi', 'laser', 'cinema'],
      variantType: 'Model',
      sizes: ['Horizon S Pro 4K (2400 Lumens)', 'Horizon S Max 4K (3100 Lumens Peak)'],
      colors: [
        { name: 'Midnight Sand', hex: '#d4af37', img: 'assets/images/products/xgimi_projector.jpg' }
      ],
      specifications: {
        'Resolution': 'True 4K UHD (3840 x 2160 pixels)',
        'Brightness': '3100 ISO Lumens Dual-Light 2.0 Laser',
        'Audio': 'Dual 12W Harman Kardon Integrated Sound System',
        'Smart OS': 'Android TV 11.0 with Netflix & Disney+ Certified'
      },
      compatibleIds: ['sony-wh1000xm5-006', 'apple-macbook-m3-008']
    },
    {
      id: 'samsung-galaxy-watch-025',
      sku: 'SM-W8U-025',
      name: 'Samsung Galaxy Watch8 Ultra (47mm Titanium, Bluetooth, Sapphire Crystal)',
      category: 'Electronics',
      subcategory: 'Smartwatches',
      brand: 'Samsung',
      price: 299.99,
      originalPrice: 429.99,
      discount: 30,
      rating: 4.8,
      reviews: 1120,
      stock: 14,
      badge: 'Best Seller',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 32 * 3600 * 1000).toISOString(),
      stockSoldPercent: 81,
      image: 'assets/images/products/galaxy_watch_ultra.jpg',
      secondaryImage: 'assets/images/products/galaxy_watch_ultra.jpg',
      images: ['assets/images/products/galaxy_watch_ultra.jpg'],
      description: 'Rugged titanium 100m water-resistant multisport GPS smartwatch with dual-frequency GPS, Advanced BioActive sensor, ECG, body composition, and 100-hour battery life.',
      features: [
        'Cushion-design Grade 4 Titanium case with scratch-proof Sapphire Crystal glass',
        '10ATM water resistance and MIL-STD-810H extreme temperature military durability',
        'Dual-frequency L1 + L5 GPS delivers pinpoint accuracy in dense cities and deep forests',
        'BioActive Health Sensor 2.0: Continuous ECG, heart rate, blood oxygen, and sleep apnea detection'
      ],
      tags: ['electronics', 'smartwatch', 'samsung', 'watch', 'fitness', 'gps', 'titanium', 'orange'],
      variantType: 'Size & Band',
      sizes: ['47mm Marine Titanium (Orange Band)', '47mm Dark Titanium (Black Band)', '47mm White Titanium (White Band)'],
      colors: [
        { name: 'Marine Orange', hex: '#f97316', img: 'assets/images/products/galaxy_watch_ultra.jpg' }
      ],
      specifications: {
        'Display': '1.5-inch Super AMOLED (3000 nits Peak)',
        'Case': 'Aerospace Grade 4 Titanium',
        'Water Resistance': '10ATM / 100 Meters + IP68',
        'Battery': 'Up to 100 Hours (Power Saving Mode)'
      },
      compatibleIds: ['samsung-galaxy-s25-023', 'sony-wh1000xm5-006']
    },
    {
      id: 'ecovacs-deebot-vacuum-026',
      sku: 'EC-X11-026',
      name: 'ECOVACS Deebot X11 OmniCyclone Smart Robot Vacuum & Auto-Mop Self-Emptying Dock',
      category: 'Home & Kitchen',
      subcategory: 'Smart Cleaning',
      brand: 'ECOVACS',
      price: 699.00,
      originalPrice: 999.00,
      discount: 30,
      rating: 4.7,
      reviews: 780,
      stock: 8,
      badge: 'Hot Pick',
      isBestSeller: false,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
      stockSoldPercent: 74,
      image: 'assets/images/products/robot_vacuum_omni.jpg',
      secondaryImage: 'assets/images/products/robot_vacuum_omni.jpg',
      images: ['assets/images/products/robot_vacuum_omni.jpg'],
      description: 'All-in-one hands-free cleaning station with 8000Pa suction power, dual OZMO Turbo pressurized spinning mops, hot-water mop washing, and auto-dust emptying.',
      features: [
        '8000Pa monster suction effortlessly lifts pet hair, dust, and deep carpet debris',
        'Dual OZMO Turbo 2.0 pressurized 180 RPM spinning mops scrub tough floor stains',
        'All-in-One OMNI Station: Auto-empties dust, washes mops with 55°C hot water, and heat dries',
        'AIVI 3D 2.0 Obstacle Avoidance with TrueMapping 2.0 LiDAR millimeter precision navigation'
      ],
      tags: ['home', 'kitchen', 'vacuum', 'robot', 'cleaning', 'ecovacs', 'smart-home', 'mop'],
      variantType: 'Station Type',
      sizes: ['Standard Omni Station', 'Direct Water Line Auto-Refill Station (+ $120)'],
      colors: [
        { name: 'Pure White', hex: '#ffffff', img: 'assets/images/products/robot_vacuum_omni.jpg' }
      ],
      specifications: {
        'Suction Power': '8000Pa Hurricane Suction',
        'Mopping': 'Dual Spinning Mops with 180 RPM + 6N Downward Pressure',
        'Station Features': 'Auto Dust Empty + 55°C Hot Water Mop Wash + 2h Hot Air Dry',
        'Navigation': 'TrueMapping 2.0 LiDAR + AIVI 3D Vision AI'
      },
      compatibleIds: ['aura-espresso-013', 'air-fryer-pro-021']
    },
    {
      id: 'dji-mini-4-pro-027',
      sku: 'DJI-M4P-027',
      name: 'DJI Mini 4 Pro 4K HDR Camera Drone with Omnidirectional Obstacle Sensing',
      category: 'Electronics',
      subcategory: 'Drones & Cameras',
      brand: 'DJI',
      price: 759.00,
      originalPrice: 899.00,
      discount: 16,
      rating: 4.9,
      reviews: 950,
      stock: 10,
      badge: 'Editor Choice',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
      stockSoldPercent: 82,
      image: 'assets/images/products/dji_drone.jpg',
      secondaryImage: 'assets/images/products/dji_drone.jpg',
      images: ['assets/images/products/dji_drone.jpg'],
      description: 'Under 249g ultra-lightweight folding drone featuring 4K/60fps HDR True Vertical shooting, omnidirectional obstacle sensing, and 20km FHD video transmission.',
      features: [
        'Under 249g regulation-friendly compact foldable design (no FAA registration required)',
        '4K/60fps HDR video recording with 1/1.3-inch CMOS sensor and dual native ISO',
        'Omnidirectional active obstacle sensing with APAS 5.0 smart flight assistance',
        'Up to 34 minutes max flight time per intelligent battery pack'
      ],
      tags: ['electronics', 'drone', 'dji', 'camera', '4k', 'photography', 'aerial'],
      variantType: 'Combo Bundle',
      sizes: ['Standard RC-N2 Package', 'Fly More Combo (3 Batteries + Bag) (+ $190)'],
      colors: [
        { name: 'Stealth Grey', hex: '#64748b', img: 'assets/images/products/dji_drone.jpg' }
      ],
      specifications: {
        'Weight': '249 grams Lightweight',
        'Camera': '48MP 1/1.3-inch CMOS Sensor (4K/60fps HDR)',
        'Flight Time': '34 Minutes Max per Battery',
        'Max Range': '20km O4 FHD Video Transmission'
      },
      compatibleIds: ['apple-macbook-m3-008', 'samsung-galaxy-s25-023']
    },
    {
      id: 'jordan-1-retro-chicago-028',
      sku: 'JD-CHI-028',
      name: 'Air Jordan 1 Retro High OG "Chicago" Leather Basketball Sneakers',
      category: 'Footwear',
      subcategory: 'High-Tops',
      brand: 'Nike',
      price: 179.99,
      originalPrice: 220.00,
      discount: 18,
      rating: 5.0,
      reviews: 3840,
      stock: 14,
      badge: 'Best Seller',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: false,
      dealEnds: new Date(Date.now() + 30 * 3600 * 1000).toISOString(),
      stockSoldPercent: 94,
      image: 'assets/images/products/jordan_sneakers.jpg',
      secondaryImage: 'assets/images/products/jordan_sneakers.jpg',
      images: ['assets/images/products/jordan_sneakers.jpg'],
      description: 'The legendary silhouette that started it all. Premium full-grain red, white, and black leather with iconic Wings logo, encapsulated Nike Air-Sole unit, and vintage rubber cupsole.',
      features: [
        'Premium full-grain genuine leather upper with perforated toe box ventilation',
        'Encapsulated Nike Air-Sole unit in heel for lightweight all-day cushioning',
        'Deep flex groove solid rubber cupsole with pivot circle court traction',
        'Embossed Wings logo and woven Nike Air tongue label branding'
      ],
      tags: ['footwear', 'jordan', 'nike', 'sneakers', 'high-top', 'chicago', 'basketball', 'streetwear'],
      variantType: 'Size',
      sizes: ['US 8.0', 'US 8.5', 'US 9.0', 'US 9.5', 'US 10.0', 'US 10.5', 'US 11.0', 'US 12.0'],
      colors: [
        { name: 'Chicago Red / White / Black', hex: '#ef4444', img: 'assets/images/products/jordan_sneakers.jpg' }
      ],
      specifications: {
        'Upper Material': '100% Genuine Full-Grain Leather',
        'Cushioning': 'Encapsulated Air-Sole Unit',
        'Outsole': 'High-Traction Solid Rubber',
        'Profile': 'High-Top Ankle Support'
      },
      compatibleIds: ['nike-air-max-001', 'urban-fleece-hoodie-011']
    },
    {
      id: 'dyson-supersonic-nural-029',
      sku: 'DY-SONIC-029',
      name: 'Dyson Supersonic Nural™ Intelligent Fast Hair Dryer (Rose Gold & Iron)',
      category: 'Beauty',
      subcategory: 'Hair Care',
      brand: 'Dyson',
      price: 429.00,
      originalPrice: 499.00,
      discount: 14,
      rating: 4.9,
      reviews: 1680,
      stock: 9,
      badge: 'Flagship',
      isBestSeller: true,
      isDeal: true,
      isTrending: true,
      isNew: true,
      dealEnds: new Date(Date.now() + 40 * 3600 * 1000).toISOString(),
      stockSoldPercent: 86,
      image: 'assets/images/products/dyson_hairdryer.jpg',
      secondaryImage: 'assets/images/products/dyson_hairdryer.jpg',
      images: ['assets/images/products/dyson_hairdryer.jpg'],
      description: 'Scalp Protect Mode automatically adapts heat to maintain optimal 55°C scalp comfort, preserving moisture barrier and extreme hair shine with magnetic precision styling attachments.',
      features: [
        'Nural™ sensor network automatically adjusts temperature to protect scalp barrier',
        'V9 digital motor spins up to 110,000 RPM producing focused high-velocity airflow',
        'Includes 5 magnetic styling attachments with automatic attachment learning memory',
        'Pause detect accelerometer knows when dryer is put down, pausing heat and reducing noise'
      ],
      tags: ['beauty', 'hair', 'dyson', 'hairdryer', 'grooming', 'luxury', 'styling'],
      variantType: 'Color Edition',
      sizes: ['Standard Salon Edition', 'Deluxe Velvet Case Gift Set (+ $50)'],
      colors: [
        { name: 'Rose Gold / Iron', hex: '#fb7185', img: 'assets/images/products/dyson_hairdryer.jpg' }
      ],
      specifications: {
        'Motor': 'Dyson V9 Digital Motor (110,000 RPM)',
        'Heat Settings': '4 Precise Heat Settings (28°C Cold to 100°C Fast Dry)',
        'Airflow': '41 Liters / Second Focused High-Velocity Jet',
        'Weight': '650 grams Balanced Center of Gravity'
      },
      compatibleIds: ['loreal-revitalift-set-020']
    }
  ];

  /* --------------------------------------------------------------------------
     CATEGORIES MASTER DEFINITIONS
     -------------------------------------------------------------------------- */
  const CATEGORIES = [
    {
      id: 'electronics',
      name: 'Electronics',
      icon: '⚡',
      badge: 'High Tech',
      count: 4,
      image: 'assets/images/products/macbook_laptop.jpg',
      description: 'Smartphones, laptops, studio ANC headphones, 4K displays & wearables.',
      subcategories: ['Headphones', 'Smartwatches', 'Laptops', 'Chargers', 'Accessories']
    },
    {
      id: 'fashion',
      name: 'Fashion',
      icon: '✨',
      badge: 'Trendsetting',
      count: 5,
      image: 'assets/images/products/classy_light_coat.jpg',
      description: 'Tailored wool overcoats, designer trench coats, hoodies, and luxury leather accessories.',
      subcategories: ['Coats & Jackets', 'Hoodies & Sweaters', 'Bags & Luggage', 'Accessories', 'Outerwear']
    },
    {
      id: 'footwear',
      name: 'Footwear',
      icon: '👟',
      badge: 'Performance',
      count: 3,
      image: 'assets/images/products/white_running_sneakers.jpg',
      description: 'Athletic running shoes, high-top desert sneakers, and prime Boost sneakers.',
      subcategories: ['Running Shoes', 'High-Tops', 'Casual Sneakers', 'Sports Training']
    },
    {
      id: 'gaming',
      name: 'Gaming',
      icon: '🎮',
      badge: 'Next-Gen',
      count: 2,
      image: 'assets/images/products/vr_headset.jpg',
      description: 'Spatial 4K VR headsets, RGB hall-effect controllers, and esports gear.',
      subcategories: ['VR Gear', 'Controllers', 'Gaming Accessories', 'PC Peripherals']
    },
    {
      id: 'home-kitchen',
      name: 'Home & Kitchen',
      icon: '☕',
      badge: 'Smart Living',
      count: 2,
      image: 'assets/images/products/espresso_machine.jpg',
      description: '15-bar barista espresso machines, rapid-air vortex fryers, and smart kitchenware.',
      subcategories: ['Kitchen Appliances', 'Coffee & Espresso', 'Cookware', 'Smart Home']
    },
    {
      id: 'beauty',
      name: 'Beauty',
      icon: '🌿',
      badge: 'Organic Luxe',
      count: 1,
      image: 'assets/images/products/beauty_set.jpg',
      description: 'Clinically proven multi-peptide anti-aging serums and clean organic skincare.',
      subcategories: ['Skincare', 'Serums & Oils', 'Anti-Aging', 'Personal Care']
    }
  ];

  /* --------------------------------------------------------------------------
     COUPONS DEFINITION
     -------------------------------------------------------------------------- */
  const COUPONS = {
    'SAVE20': { code: 'SAVE20', discountPercent: 20, description: '20% OFF Entire Order' },
    'UPCOMER10': { code: 'UPCOMER10', discountPercent: 10, description: '10% OFF Welcome Bonus' },
    'FREESHIP': { code: 'FREESHIP', freeShipping: true, description: 'Free Standard Shipping' },
    'FLASH30': { code: 'FLASH30', discountPercent: 30, description: '30% OFF Flash Sale Special' }
  };

  /* --------------------------------------------------------------------------
     PRODUCT ACCESS & FILTER METHODS
     -------------------------------------------------------------------------- */
  function getAllProducts() {
    return PRODUCTS;
  }

  function getAllCategories() {
    return CATEGORIES;
  }

  function getProductById(id) {
    if (!id) return PRODUCTS[0];
    const cleanId = id.toString().trim().toLowerCase();
    return PRODUCTS.find(p => p.id.toLowerCase() === cleanId || (p.sku && p.sku.toLowerCase() === cleanId)) || PRODUCTS[0];
  }

  function getProductsByCategory(categoryName) {
    if (!categoryName || categoryName.toLowerCase() === 'all') return PRODUCTS;
    const cat = categoryName.trim().toLowerCase();
    return PRODUCTS.filter(p => 
      p.category.toLowerCase() === cat || 
      (p.category.toLowerCase().replace('&', '').replace(/\s+/g, '-') === cat) ||
      (p.subcategory && p.subcategory.toLowerCase().includes(cat))
    );
  }

  function getFlashDeals() {
    return PRODUCTS.filter(p => p.isDeal || p.discount >= 20);
  }

  function getBestSellers() {
    return PRODUCTS.filter(p => p.isBestSeller || p.rating >= 4.8);
  }

  function getTrendingProducts() {
    return PRODUCTS.filter(p => p.isTrending);
  }

  function getNewArrivals() {
    return PRODUCTS.filter(p => p.isNew || p.discount < 20);
  }

  function searchProducts(query, category = 'all') {
    if (!query && (!category || category === 'all')) return PRODUCTS;

    const q = (query || '').toLowerCase().trim();
    let list = PRODUCTS;

    if (category && category !== 'all') {
      const catClean = category.toLowerCase().replace('&', '').replace(/\s+/g, '-');
      list = list.filter(p => 
        p.category.toLowerCase() === category.toLowerCase() ||
        p.category.toLowerCase().replace('&', '').replace(/\s+/g, '-') === catClean
      );
    }

    if (!q) return list;

    return list.filter(p => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      const matchSub = p.subcategory ? p.subcategory.toLowerCase().includes(q) : false;
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchTags = p.tags ? p.tags.some(t => t.toLowerCase().includes(q)) : false;
      return matchName || matchBrand || matchCategory || matchSub || matchDesc || matchTags;
    });
  }

  function sortProducts(productsList, sortBy = 'featured') {
    const list = [...productsList];
    switch (sortBy) {
      case 'price-low':
        return list.sort((a, b) => a.price - b.price);
      case 'price-high':
        return list.sort((a, b) => b.price - a.price);
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      case 'reviews':
        return list.sort((a, b) => b.reviews - a.reviews);
      case 'discount':
        return list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
      case 'newest':
        return list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      case 'featured':
      default:
        return list.sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
    }
  }

  function getRelatedProducts(currentProduct, limit = 4) {
    if (!currentProduct) return PRODUCTS.slice(0, limit);
    return PRODUCTS
      .filter(p => p.id !== currentProduct.id)
      .map(product => {
        let score = 0;
        if (product.category === currentProduct.category) score += 40;
        if (product.brand === currentProduct.brand) score += 30;
        if (product.tags && currentProduct.tags) {
          const shared = product.tags.filter(t => currentProduct.tags.includes(t)).length;
          score += shared * 10;
        }
        score += product.rating * 5;
        return { ...product, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  function getFrequentlyBoughtTogether(currentProduct) {
    if (!currentProduct) return [];
    let list = [];
    if (currentProduct.compatibleIds && currentProduct.compatibleIds.length > 0) {
      list = currentProduct.compatibleIds
        .map(id => PRODUCTS.find(p => p.id === id))
        .filter(Boolean);
    }
    if (list.length < 2) {
      const extra = PRODUCTS.filter(p => p.id !== currentProduct.id && !list.some(x => x.id === p.id));
      list.push(...extra.slice(0, 2 - list.length));
    }
    return list.slice(0, 2);
  }

  /* --------------------------------------------------------------------------
     MASTER CARD HTML RENDERER
     -------------------------------------------------------------------------- */
  function renderProductCardHTML(product, options = {}) {
    const isWishlisted = window.UPCOMER_STORE ? window.UPCOMER_STORE.isWishlisted(product.id) : false;
    const isOutOfStock = product.stock === 0;
    const showQuickAdd = (options.showQuickAdd !== false && options.showAddToCart !== false);

    const heartSvg = isWishlisted
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

    const mrpPrice = product.originalPrice ? product.originalPrice : (product.price * 1.25);

    return `
      <div class="product-card" data-id="${product.id}" data-category="${product.category}" onclick="if (!event.target.closest('.card-wishlist-btn') && !event.target.closest('.card-quick-add-btn') && !event.target.closest('.card-store-link') && !event.target.closest('button')) window.location.href='product.html?id=${product.id}';">
        <div class="card-image-wrap">
          ${product.badge ? `<span class="card-badge ${product.badge.toLowerCase().replace(/\s+/g, '-')}">${product.badge}</span>` : ''}

          <button class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" 
                  data-id="${product.id}" 
                  title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}"
                  aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
                  onclick="event.stopPropagation(); event.preventDefault(); window.UPCOMER_STORE.toggleWishlist('${product.id}');">
            ${heartSvg}
          </button>

          <a href="product.html?id=${product.id}" class="card-img-link" title="${product.name}">
            <img src="${product.image}" 
                 alt="${product.name}" 
                 class="card-img primary-img" 
                 loading="lazy" 
                 onerror="this.src='assets/images/products/white_running_sneakers.jpg'">
            ${product.secondaryImage && product.secondaryImage !== product.image ? `
              <img src="${product.secondaryImage}" 
                   alt="" 
                   class="card-img secondary-img" 
                   loading="lazy"
                   onerror="this.style.display='none'">
            ` : ''}
          </a>

          ${showQuickAdd ? `
            <!-- Amazon Deals Style Floating Quick Add Button (+) -->
            <button class="card-quick-add-btn ${isOutOfStock ? 'disabled' : ''}" 
                    title="${isOutOfStock ? 'Sold Out' : 'Quick Add to Cart'}"
                    aria-label="Quick Add to Cart"
                    ${isOutOfStock ? 'disabled' : ''}
                    onclick="event.stopPropagation(); event.preventDefault(); window.UPCOMER_STORE.addToCart(window.UPCOMER_PRODUCTS.getProductById('${product.id}'), 1);">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
          ` : ''}
        </div>

        <div class="card-content">
          <!-- Deal Badge Row -->
          <div class="card-deal-badge-row">
            <span class="deal-pill-red">${product.discount || 24}% off</span>
            <span class="deal-pill-label">Limited time deal</span>
          </div>

          <!-- Price & M.R.P. Row -->
          <div class="card-deal-price-row">
            <span class="deal-currency">$</span>
            <span class="deal-main-price">${product.price.toFixed(2)}</span>
            <span class="deal-mrp-text">M.R.P.: <del>$${mrpPrice.toFixed(2)}</del></span>
          </div>

          <!-- Title -->
          <h3 class="card-title">
            <a href="product.html?id=${product.id}" title="${product.name}">${product.name}</a>
          </h3>

          <!-- Rating -->
          <div class="card-rating-row">
            <span class="card-rating-score">${product.rating.toFixed(1)}</span>
            <span class="card-stars-yellow">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span class="card-review-count">(${product.reviews.toLocaleString()})</span>
          </div>

          <!-- Store Deal Link -->
          <a href="shop.html?brand=${encodeURIComponent(product.brand)}" class="card-store-link" onclick="event.stopPropagation();">
            <span>Shop ${product.brand} Deals</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </a>
        </div>
      </div>
    `;
  }

  // Export to global namespace
  window.UPCOMER_PRODUCTS = {
    PRODUCTS,
    CATEGORIES,
    COUPONS,
    getAllProducts,
    getAllCategories,
    getProductById,
    getProductsByCategory,
    getFlashDeals,
    getBestSellers,
    getTrendingProducts,
    getNewArrivals,
    searchProducts,
    sortProducts,
    getRelatedProducts,
    getFrequentlyBoughtTogether,
    renderProductCardHTML
  };

})(window);
