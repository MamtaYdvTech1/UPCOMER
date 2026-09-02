/**
 * Upcomer Master Unified Store & UI Engine (js/store.js)
 * High-performance, reactive client-side store engine providing:
 * - Cart state, calculations, coupons, and Slide-out Cart Drawer
 * - Wishlist system with instant badge counter synchronization
 * - Product Comparison system (up to 4 products) with floating tray & comparison modal
 * - Recently Viewed products tracker
 * - User Authentication, session, and Saved Addresses manager
 * - Orders creation, localStorage persistence, and 5-stage tracking
 * - Global Toast notifications, Live Search autocomplete, Quick View modal,
 *   Theme switcher (Light/Dark), Mega Menu, Mobile navigation, and Newsletter.
 */

(function (window) {
  'use strict';

  // Storage Keys
  const CART_KEY = 'upcomer_cart';
  const WISHLIST_KEY = 'upcomer_wishlist';
  const COMPARE_KEY = 'upcomer_compare';
  const RECENTLY_VIEWED_KEY = 'upcomer_recently_viewed';
  const USER_KEY = 'upcomer_current_user';
  const USERS_LIST_KEY = 'upcomer_registered_users';
  const ADDRESSES_KEY = 'upcomer_saved_addresses';
  const ORDERS_KEY = 'upcomer_orders';
  const COUPON_KEY = 'upcomer_applied_coupon';
  const THEME_KEY = 'upcomer_theme';
  const ANNOUNCEMENT_KEY = 'upcomer_announcement_closed';
  const NEWSLETTER_KEY = 'upcomer_newsletter_subscribed';

  const FREE_SHIPPING_THRESHOLD = 75.00;
  const STANDARD_SHIPPING_FEE = 9.99;
  const TAX_RATE = 0.08; // 8%

  /* --------------------------------------------------------------------------
     1. CATALOG BRIDGING
     -------------------------------------------------------------------------- */
  function getCatalogProducts() {
    if (window.UPCOMER_PRODUCTS && typeof window.UPCOMER_PRODUCTS.getAllProducts === 'function') {
      return window.UPCOMER_PRODUCTS.getAllProducts();
    }
    return [];
  }

  function getCatalogProductById(id) {
    if (window.UPCOMER_PRODUCTS && typeof window.UPCOMER_PRODUCTS.getProductById === 'function') {
      return window.UPCOMER_PRODUCTS.getProductById(id);
    }
    return null;
  }

  /* --------------------------------------------------------------------------
     2. CART SYSTEM
     -------------------------------------------------------------------------- */
  function getCart() {
    try {
      const stored = localStorage.getItem(CART_KEY);
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error('Error parsing cart:', e);
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      updateGlobalBadges();
      renderMiniCartDrawer();
      window.dispatchEvent(new CustomEvent('upcomer:cart-updated', { 
        detail: { cart, count: getCartCount(), subtotal: getCartSubtotal() } 
      }));
    } catch (e) {
      console.error('Error saving cart:', e);
    }
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + (parseInt(item.quantity, 10) || 1), 0);
  }

  function getCartSubtotal() {
    return getCart().reduce((sum, item) => sum + ((parseFloat(item.price) || 0) * (parseInt(item.quantity, 10) || 1)), 0);
  }

  function addToCart(productOrId, quantity = 1, variant = '', color = '') {
    let product = typeof productOrId === 'object' ? productOrId : getCatalogProductById(productOrId);
    if (!product) return getCart();

    const cart = getCart();
    const q = Math.max(1, parseInt(quantity, 10) || 1);
    const selectedVariant = variant || (product.sizes ? product.sizes[0] : 'Standard');
    const selectedColor = color || (product.colors && product.colors[0] ? product.colors[0].name : '');
    const img = (product.colors && product.colors.find(c => c.name === selectedColor)?.img) || product.image || 'assets/images/products/white_running_sneakers.jpg';

    const existingIndex = cart.findIndex(item => 
      item.id === product.id && 
      item.variant === selectedVariant && 
      (selectedColor ? item.color === selectedColor : true)
    );

    if (existingIndex > -1) {
      cart[existingIndex].quantity += q;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        brand: product.brand || 'UPCOMER',
        price: parseFloat(product.price) || 0,
        originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : null,
        image: img,
        variant: selectedVariant,
        color: selectedColor,
        quantity: q
      });
    }

    saveCart(cart);
    openCartDrawer();
    return cart;
  }

  function updateQuantity(id, variant, quantity) {
    let cart = getCart();
    const q = parseInt(quantity, 10);
    const index = cart.findIndex(item => item.id === id && (variant ? item.variant === variant : true));

    if (index > -1) {
      if (q <= 0) {
        cart.splice(index, 1);
      } else {
        cart[index].quantity = q;
      }
      saveCart(cart);
    }
    return cart;
  }

  function removeFromCart(id, variant) {
    let cart = getCart();
    const index = cart.findIndex(item => item.id === id && (variant ? item.variant === variant : true));
    if (index > -1) {
      cart.splice(index, 1);
      saveCart(cart);
    }
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  function applyCoupon(code) {
    if (!code) return { success: false, message: 'Please enter a coupon code.' };
    const clean = code.trim().toUpperCase();
    const coupons = (window.UPCOMER_PRODUCTS && window.UPCOMER_PRODUCTS.COUPONS) || {
      'SAVE20': { code: 'SAVE20', discountPercent: 20, description: '20% OFF Entire Order' },
      'UPCOMER10': { code: 'UPCOMER10', discountPercent: 10, description: '10% OFF Welcome Bonus' },
      'FREESHIP': { code: 'FREESHIP', freeShipping: true, description: 'Free Standard Shipping' },
      'FLASH30': { code: 'FLASH30', discountPercent: 30, description: '30% OFF Flash Special' }
    };

    if (coupons[clean]) {
      localStorage.setItem(COUPON_KEY, JSON.stringify(coupons[clean]));
      showToast(`🎉 Coupon "${clean}" applied! (${coupons[clean].description})`, 'success');
      window.dispatchEvent(new CustomEvent('upcomer:coupon-updated', { detail: coupons[clean] }));
      return { success: true, coupon: coupons[clean] };
    } else {
      showToast(`✕ Invalid promo code "${clean}". Try SAVE20 or UPCOMER10`, 'error');
      return { success: false, message: 'Invalid coupon code.' };
    }
  }

  function getAppliedCoupon() {
    try {
      const stored = localStorage.getItem(COUPON_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  }

  function removeCoupon() {
    localStorage.removeItem(COUPON_KEY);
    showToast('Coupon removed', 'info');
    window.dispatchEvent(new CustomEvent('upcomer:coupon-updated', { detail: null }));
  }

  function getCartCalculations() {
    const subtotal = getCartSubtotal();
    const coupon = getAppliedCoupon();
    let discountAmount = 0;

    if (coupon) {
      if (coupon.discountPercent) {
        discountAmount = (subtotal * coupon.discountPercent) / 100;
      }
    }

    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    let shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || (coupon && coupon.freeShipping) || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
    const tax = discountedSubtotal * TAX_RATE;
    const grandTotal = discountedSubtotal + shippingFee + tax;

    const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const freeShippingProgressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

    return {
      subtotal,
      discountAmount,
      coupon,
      shippingFee,
      tax,
      grandTotal,
      isFreeShipping: shippingFee === 0 && subtotal > 0,
      amountNeededForFreeShipping,
      freeShippingProgressPercent
    };
  }

  /* --------------------------------------------------------------------------
     3. WISHLIST SYSTEM
     -------------------------------------------------------------------------- */
  function getWishlist() {
    try {
      const stored = localStorage.getItem(WISHLIST_KEY);
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function isWishlisted(id) {
    return getWishlist().includes(id);
  }

  function toggleWishlist(id) {
    let wishlist = getWishlist();
    const product = getCatalogProductById(id);
    const wasAdded = !wishlist.includes(id);

    if (wasAdded) {
      wishlist.push(id);
    } else {
      wishlist = wishlist.filter(x => x !== id);
    }

    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    updateGlobalBadges();

    // Instant Visual DOM Sync across all buttons matching this product id
    document.querySelectorAll(`.card-wishlist-btn[data-id="${id}"], #pdpWishlistBtn[data-id="${id}"], [data-wishlist-id="${id}"]`).forEach(btn => {
      if (wasAdded) {
        btn.classList.add('active');
        btn.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
        btn.setAttribute('title', 'Remove from Wishlist');
      } else {
        btn.classList.remove('active');
        btn.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
        btn.setAttribute('title', 'Add to Wishlist');
      }
    });

    window.dispatchEvent(new CustomEvent('upcomer:wishlist-updated', { detail: { wishlist, id, wasAdded } }));
    return wasAdded;
  }

  function removeFromWishlist(id) {
    let wishlist = getWishlist().filter(x => x !== id);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    updateGlobalBadges();
    window.dispatchEvent(new CustomEvent('upcomer:wishlist-updated', { detail: { wishlist } }));
  }

  function clearWishlist() {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify([]));
    updateGlobalBadges();
    window.dispatchEvent(new CustomEvent('upcomer:wishlist-updated', { detail: { wishlist: [] } }));
  }

  function moveWishlistToCart(id) {
    const product = getCatalogProductById(id);
    if (product) {
      addToCart(product, 1);
      removeFromWishlist(id);
    }
  }

  function getWishlistCount() {
    return getWishlist().length;
  }

  /* --------------------------------------------------------------------------
     4. PRODUCT COMPARISON SYSTEM
     -------------------------------------------------------------------------- */
  function getCompareList() {
    try {
      const stored = localStorage.getItem(COMPARE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  function isCompared(id) {
    return getCompareList().includes(id);
  }

  function toggleCompare(id) {
    let list = getCompareList();
    if (list.includes(id)) {
      list = list.filter(x => x !== id);
    } else {
      if (list.length >= 4) return false;
      list.push(id);
    }

    localStorage.setItem(COMPARE_KEY, JSON.stringify(list));
    renderCompareFloatingBar();
    window.dispatchEvent(new CustomEvent('upcomer:compare-updated', { detail: { list } }));
    return list.includes(id);
  }

  function removeFromCompare(id) {
    let list = getCompareList().filter(x => x !== id);
    localStorage.setItem(COMPARE_KEY, JSON.stringify(list));
    renderCompareFloatingBar();
    window.dispatchEvent(new CustomEvent('upcomer:compare-updated', { detail: { list } }));
  }

  function clearCompare() {
    localStorage.setItem(COMPARE_KEY, JSON.stringify([]));
    renderCompareFloatingBar();
    window.dispatchEvent(new CustomEvent('upcomer:compare-updated', { detail: { list: [] } }));
  }

  /* --------------------------------------------------------------------------
     5. RECENTLY VIEWED PRODUCTS TRACKER
     -------------------------------------------------------------------------- */
  function getRecentlyViewed() {
    try {
      const stored = localStorage.getItem(RECENTLY_VIEWED_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  function addToRecentlyViewed(id) {
    if (!id) return;
    let list = getRecentlyViewed().filter(x => x !== id);
    list.unshift(id);
    if (list.length > 8) list = list.slice(0, 8);
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(list));
  }

  /* --------------------------------------------------------------------------
     6. USER AUTH & SAVED ADDRESSES
     -------------------------------------------------------------------------- */
  function getCurrentUser() {
    try {
      const stored = localStorage.getItem(USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  }

  function isLoggedIn() {
    return getCurrentUser() !== null;
  }

  function login(email, password, remember = true) {
    if (!email || !password) return { success: false, message: 'Please provide both email and password.' };
    
    // Check registered users
    let users = getRegisteredUsers();
    let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      showToast('No account found with this email. Please create an account first.', 'error');
      return { 
        success: false, 
        message: 'No account found with this email. Please click "Create one here" below to register.' 
      };
    }

    localStorage.setItem(USER_KEY, JSON.stringify(user));
    updateGlobalBadges();
    showToast(`Welcome back, ${user.firstName || user.name}! 👋`, 'success');
    window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { detail: { user } }));
    return { success: true, user };
  }

  function register(userData) {
    if (!userData.email || !userData.firstName) {
      return { success: false, message: 'Please fill out all required fields.' };
    }

    let users = getRegisteredUsers();
    if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
      return { success: false, message: 'An account with this email already exists. Please sign in.' };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      firstName: userData.firstName,
      lastName: userData.lastName || '',
      name: `${userData.firstName} ${userData.lastName || ''}`.trim(),
      email: userData.email.toLowerCase(),
      phone: userData.phone || '+1 (555) 019-2834',
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    };

    users.push(newUser);
    localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));

    updateGlobalBadges();
    showToast(`🎉 Account created successfully! Welcome, ${newUser.firstName}!`, 'success');
    window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { detail: { user: newUser } }));
    return { success: true, user: newUser };
  }

  function logout() {
    localStorage.removeItem(USER_KEY);
    updateGlobalBadges();
    showToast('Signed out successfully', 'info');
    window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { detail: { user: null } }));
    setTimeout(() => {
      if (window.location.pathname.includes('account.html') || window.location.pathname.includes('orders.html')) {
        window.location.href = 'index.html';
      }
    }, 400);
  }

  function updateProfile(updatedFields) {
    let user = getCurrentUser();
    if (!user) return { success: false, message: 'No user signed in' };

    user = { ...user, ...updatedFields };
    if (updatedFields.firstName || updatedFields.lastName) {
      user.name = `${user.firstName} ${user.lastName || ''}`.trim();
    }

    localStorage.setItem(USER_KEY, JSON.stringify(user));
    
    let users = getRegisteredUsers();
    const idx = users.findIndex(u => u.id === user.id || u.email === user.email);
    if (idx > -1) users[idx] = user;
    localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));

    updateGlobalBadges();
    showToast('Profile updated successfully! ✓', 'success');
    window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { detail: { user } }));
    return { success: true, user };
  }

  function getRegisteredUsers() {
    try {
      const stored = localStorage.getItem(USERS_LIST_KEY);
      return stored ? JSON.parse(stored) : [
        {
          id: 'usr_demo',
          firstName: 'Alex',
          lastName: 'Morgan',
          name: 'Alex Morgan',
          email: 'alex.morgan@example.com',
          phone: '+1 (555) 432-8921',
          joinedDate: 'Jan 2026'
        }
      ];
    } catch (e) {
      return [];
    }
  }

  function getSavedAddresses() {
    try {
      const stored = localStorage.getItem(ADDRESSES_KEY);
      if (stored) return JSON.parse(stored);
      // Default initial mock address
      return [
        {
          id: 'addr_1',
          isDefault: true,
          fullName: 'Alex Morgan',
          phone: '+1 (555) 432-8921',
          street: '742 Evergreen Terrace, Suite 4B',
          city: 'San Francisco',
          state: 'CA',
          postalCode: '94107',
          country: 'United States',
          type: 'Home'
        }
      ];
    } catch (e) {
      return [];
    }
  }

  function saveAddress(address) {
    let list = getSavedAddresses();
    if (address.id) {
      const idx = list.findIndex(a => a.id === address.id);
      if (idx > -1) list[idx] = address;
    } else {
      address.id = 'addr_' + Date.now();
      if (list.length === 0 || address.isDefault) {
        list.forEach(a => a.isDefault = false);
        address.isDefault = true;
      }
      list.push(address);
    }
    localStorage.setItem(ADDRESSES_KEY, JSON.stringify(list));
    showToast('Address saved successfully! ✓', 'success');
    return address;
  }

  function deleteAddress(id) {
    let list = getSavedAddresses().filter(a => a.id !== id);
    if (list.length > 0 && !list.some(a => a.isDefault)) {
      list[0].isDefault = true;
    }
    localStorage.setItem(ADDRESSES_KEY, JSON.stringify(list));
    showToast('Address deleted', 'info');
    return list;
  }

  /* --------------------------------------------------------------------------
     7. ORDERS CREATION & 5-STAGE TRACKING
     -------------------------------------------------------------------------- */
  function normalizeOrderItem(item) {
    if (!item) return null;
    let prod = null;
    let id = typeof item === 'string' ? item : (item.id || item.productId || 'nike-air-max-001');

    if (window.UPCOMER_PRODUCTS && typeof window.UPCOMER_PRODUCTS.getProductById === 'function') {
      prod = window.UPCOMER_PRODUCTS.getProductById(id);
    }

    const name = (typeof item === 'object' && item.name) || prod?.name || 'Product';
    const brand = (typeof item === 'object' && item.brand) || prod?.brand || 'UPCOMER';
    const price = parseFloat(typeof item === 'object' && item.price !== undefined ? item.price : prod?.price) || 0;
    const originalPrice = (typeof item === 'object' && item.originalPrice !== undefined) ? item.originalPrice : (prod?.originalPrice || null);
    const image = (typeof item === 'object' && (item.image || item.img)) || prod?.image || 'assets/images/products/white_running_sneakers.jpg';
    const variant = (typeof item === 'object' && (item.variant || item.size)) || 'Standard';
    const color = (typeof item === 'object' && item.color) || '';
    const quantity = parseInt(typeof item === 'object' && (item.quantity !== undefined ? item.quantity : (item.qty !== undefined ? item.qty : 1)), 10) || 1;

    return {
      id,
      name,
      brand,
      price,
      originalPrice,
      image,
      variant,
      color,
      quantity,
      totalPrice: price * quantity
    };
  }

  const SAMPLE_ORDERS = [
    {
      id: 'UPC-88421',
      orderNumber: 'UPC-88421',
      date: '2026-08-28T14:32:00Z',
      status: 'Delivered',
      statusCode: 5,
      carrier: 'FedEx Express Air ✈️',
      trackingNumber: 'FX-983021948US',
      estimatedDelivery: 'August 31, 2026',
      items: [
        {
          id: 'sony-wh1000xm5-006',
          name: 'Sony WH-1000XM5 Studio Wireless ANC Headphones',
          brand: 'Sony',
          price: 389.00,
          quantity: 1,
          variant: 'Executive Hard Case Travel Bundle',
          image: 'assets/images/products/blue_headphones.jpg'
        },
        {
          id: 'hermes-leather-wallet-016',
          name: 'Genuine Italian Leather Classic RFID Bifold Wallet',
          brand: 'Hermes',
          price: 59.00,
          quantity: 1,
          variant: 'Slim Bifold Edition',
          image: 'assets/images/products/leather_wallet.jpg'
        }
      ],
      pricing: {
        subtotal: 448.00,
        discount: 0,
        shipping: 0,
        tax: 35.84,
        total: 483.84
      },
      shippingAddress: {
        fullName: 'Alex Morgan',
        street: '742 Evergreen Terrace, Suite 4B',
        city: 'San Francisco',
        state: 'CA',
        postalCode: '94107',
        country: 'United States'
      },
      paymentMethod: {
        type: 'Credit Card',
        last4: '4242',
        brand: 'Visa'
      },
      timeline: [
        { status: 'Order Confirmed', completed: true, time: 'Aug 28, 2026 2:32 PM', note: 'Order verified & payment authorized' },
        { status: 'Packed & Processing', completed: true, time: 'Aug 29, 2026 8:15 AM', note: 'Item packaged in Upcomer Eco-Box' },
        { status: 'Shipped', completed: true, time: 'Aug 29, 2026 4:50 PM', note: 'Departed sorting facility in Newark, NJ' },
        { status: 'Out for Delivery', completed: true, time: 'Aug 31, 2026 9:10 AM', note: 'Courier out for direct delivery' },
        { status: 'Delivered', completed: true, time: 'Aug 31, 2026 1:45 PM', note: 'Handed directly to resident' }
      ]
    },
    {
      id: 'UPC-94032',
      orderNumber: 'UPC-94032',
      date: '2026-09-01T09:12:00Z',
      status: 'Out for Delivery',
      statusCode: 4,
      carrier: 'UPS Premium Express',
      trackingNumber: '1Z9999999999999999',
      estimatedDelivery: 'Today by 7:00 PM',
      items: [
        {
          id: 'nike-air-max-001',
          name: 'Nike Air Max Athletic Running Sneakers',
          brand: 'Nike',
          price: 129.99,
          quantity: 1,
          variant: 'US 9.5',
          image: 'assets/images/products/white_running_sneakers.jpg'
        }
      ],
      pricing: {
        subtotal: 129.99,
        discount: 26.00,
        shipping: 0,
        tax: 8.32,
        total: 112.31
      },
      shippingAddress: {
        fullName: 'Alex Morgan',
        street: '742 Evergreen Terrace, Suite 4B',
        city: 'San Francisco',
        state: 'CA',
        postalCode: '94107',
        country: 'United States'
      },
      paymentMethod: {
        type: 'PayPal',
        last4: 'alex.morgan@example.com',
        brand: 'PayPal Express'
      },
      timeline: [
        { status: 'Order Confirmed', completed: true, time: 'Sep 01, 2026 9:12 AM', note: 'Order placed & confirmed' },
        { status: 'Packed & Processing', completed: true, time: 'Sep 01, 2026 10:45 AM', note: 'Packed at regional fulfillment hub' },
        { status: 'Shipped', completed: true, time: 'Sep 01, 2026 1:15 PM', note: 'In transit to local dispatch depot' },
        { status: 'Out for Delivery', completed: true, time: 'Sep 01, 2026 3:30 PM', note: 'Driver en route with parcel' },
        { status: 'Delivered', completed: false, time: 'Estimated today', note: 'Pending delivery completion' }
      ]
    }
  ];

  function getOrders() {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      let ordersList = stored ? JSON.parse(stored) : null;
      if (!ordersList || !Array.isArray(ordersList) || ordersList.length === 0) {
        ordersList = SAMPLE_ORDERS;
        localStorage.setItem(ORDERS_KEY, JSON.stringify(SAMPLE_ORDERS));
      }
      
      // Cleanly normalize every order and its items
      return ordersList.map(order => {
        const normalizedItems = (order.items || []).map(normalizeOrderItem).filter(Boolean);
        return {
          ...order,
          items: normalizedItems.length > 0 ? normalizedItems : [
            normalizeOrderItem({
              id: 'nike-air-max-001',
              name: 'Nike Air Max Athletic Running Sneakers',
              brand: 'Nike',
              price: 129.99,
              quantity: 1,
              variant: 'Standard',
              image: 'assets/images/products/white_running_sneakers.jpg'
            })
          ]
        };
      });
    } catch (e) {
      return SAMPLE_ORDERS;
    }
  }

  function getOrderById(orderId) {
    if (!orderId) return null;
    const orders = getOrders();
    const clean = orderId.toString().trim().toUpperCase().replace('#', '');
    return orders.find(o => 
      (o.id && o.id.toUpperCase().replace('#', '') === clean) || 
      (o.orderNumber && o.orderNumber.toUpperCase().replace('#', '') === clean) ||
      (o.trackingNumber && o.trackingNumber.toUpperCase() === clean)
    ) || null;
  }

  function createOrder(orderData) {
    const cart = getCart();
    if (cart.length === 0 && (!orderData.items || orderData.items.length === 0)) {
      return { success: false, message: 'Cart is empty' };
    }

    const calculations = getCartCalculations();
    const orderNum = 'UPC-' + Math.floor(10000 + Math.random() * 90000);
    const dateObj = new Date();
    const estDeliveryDate = new Date(dateObj.getTime() + 3 * 24 * 3600 * 1000);
    const estDeliveryStr = estDeliveryDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    const newOrder = {
      id: orderNum,
      orderNumber: orderNum,
      date: dateObj.toISOString(),
      status: 'Processing',
      statusCode: 2,
      carrier: orderData.shippingMethod?.name === 'Express' ? 'FedEx Priority Overnight' : 'UPS Ground Delivery',
      trackingNumber: 'TRK' + Math.floor(100000000 + Math.random() * 900000000),
      estimatedDelivery: estDeliveryStr,
      items: orderData.items || [...cart],
      pricing: {
        subtotal: calculations.subtotal,
        discount: calculations.discountAmount,
        couponCode: calculations.coupon ? calculations.coupon.code : null,
        shipping: orderData.shippingMethod?.price !== undefined ? orderData.shippingMethod.price : calculations.shippingFee,
        tax: calculations.tax,
        total: orderData.totalAmount !== undefined ? orderData.totalAmount : calculations.grandTotal
      },
      shippingAddress: orderData.shippingAddress || {
        fullName: 'Alex Morgan',
        street: '742 Evergreen Terrace, Suite 4B',
        city: 'San Francisco',
        state: 'CA',
        postalCode: '94107',
        country: 'United States'
      },
      paymentMethod: orderData.paymentMethod || {
        type: 'Credit Card',
        last4: '4242',
        brand: 'Visa'
      },
      timeline: [
        { status: 'Order Confirmed', completed: true, time: 'Just now', note: 'Payment verified & order created' },
        { status: 'Packed & Processing', completed: true, time: 'In progress', note: 'Fulfillment center processing items' },
        { status: 'Shipped', completed: false, time: 'Upcoming', note: 'Awaiting dispatch carrier scan' },
        { status: 'Out for Delivery', completed: false, time: 'Upcoming', note: 'Local courier dispatch' },
        { status: 'Delivered', completed: false, time: estDeliveryStr, note: 'Direct doorstep delivery' }
      ]
    };

    let orders = getOrders();
    orders.unshift(newOrder);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

    // Clear cart and applied coupon
    saveCart([]);
    localStorage.removeItem(COUPON_KEY);

    window.dispatchEvent(new CustomEvent('upcomer:order-created', { detail: { order: newOrder } }));
    return { success: true, order: newOrder };
  }

  /* --------------------------------------------------------------------------
     8. GLOBAL TOAST NOTIFICATION SYSTEM
     -------------------------------------------------------------------------- */
  function showToast(message, type = 'info') {
    let container = document.getElementById('upcomerToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'upcomerToastContainer';
      container.className = 'upcomer-toast-container';
      document.body.appendChild(container);
    }

    // Prevent toast spam / stacking
    while (container.children.length >= 2) {
      container.removeChild(container.firstChild);
    }

    const toast = document.createElement('div');
    toast.className = `upcomer-toast upcomer-toast-${type}`;

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>`;
    } else if (type === 'error') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    } else {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }

    toast.innerHTML = `
      <div class="toast-icon-wrap">${iconSvg}</div>
      <div class="toast-msg">${message}</div>
      <button class="toast-close-btn" aria-label="Dismiss">&times;</button>
    `;

    toast.querySelector('.toast-close-btn').addEventListener('click', () => {
      toast.classList.add('toast-hiding');
      setTimeout(() => toast.remove(), 250);
    });

    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) {
        toast.classList.add('toast-hiding');
        setTimeout(() => toast.remove(), 250);
      }
    }, 2400);
  }

  /* --------------------------------------------------------------------------
     9. MINI-CART SLIDE-OUT DRAWER
     -------------------------------------------------------------------------- */
  function openCartDrawer() {
    let drawer = document.getElementById('upcomerCartDrawer');
    if (!drawer) {
      createCartDrawerDOM();
      drawer = document.getElementById('upcomerCartDrawer');
    }
    renderMiniCartDrawer();
    drawer.classList.add('active');
    document.body.classList.add('drawer-open');
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('upcomerCartDrawer');
    if (drawer) {
      drawer.classList.remove('active');
      document.body.classList.remove('drawer-open');
    }
  }

  function createCartDrawerDOM() {
    if (document.getElementById('upcomerCartDrawer')) return;

    const drawer = document.createElement('div');
    drawer.id = 'upcomerCartDrawer';
    drawer.className = 'cart-drawer-overlay';
    drawer.innerHTML = `
      <div class="cart-drawer-panel">
        <div class="cart-drawer-header">
          <div class="cart-drawer-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <h3>Your Shopping Cart (<span class="drawer-cart-count">0</span>)</h3>
          </div>
          <button class="cart-drawer-close" aria-label="Close cart drawer">&times;</button>
        </div>

        <div class="cart-drawer-shipping-bar" id="drawerShippingBar"></div>

        <div class="cart-drawer-body" id="drawerCartBody">
          <!-- Populated dynamically -->
        </div>

        <div class="cart-drawer-footer" id="drawerCartFooter">
          <!-- Populated dynamically -->
        </div>
      </div>
    `;

    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeCartDrawer();
    });
    drawer.querySelector('.cart-drawer-close').addEventListener('click', closeCartDrawer);

    document.body.appendChild(drawer);
  }

  function renderMiniCartDrawer() {
    createCartDrawerDOM();
    const cart = getCart();
    const count = getCartCount();
    const calculations = getCartCalculations();

    const countEls = document.querySelectorAll('.drawer-cart-count');
    countEls.forEach(el => el.textContent = count);

    const shippingBarEl = document.getElementById('drawerShippingBar');
    if (shippingBarEl) {
      if (calculations.subtotal >= FREE_SHIPPING_THRESHOLD) {
        shippingBarEl.innerHTML = `
          <div class="free-shipping-indicator unlocked">
            <span>🎉 <strong>Free Shipping Unlocked!</strong> You qualify for 100% free delivery.</span>
            <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width: 100%"></div></div>
          </div>
        `;
      } else {
        shippingBarEl.innerHTML = `
          <div class="free-shipping-indicator">
            <span>Add <strong>$${calculations.amountNeededForFreeShipping.toFixed(2)}</strong> more for <strong>FREE SHIPPING</strong></span>
            <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width: ${calculations.freeShippingProgressPercent}%"></div></div>
          </div>
        `;
      }
    }

    const bodyEl = document.getElementById('drawerCartBody');
    const footerEl = document.getElementById('drawerCartFooter');

    if (!bodyEl || !footerEl) return;

    if (cart.length === 0) {
      bodyEl.innerHTML = `
        <div class="cart-empty-state">
          <div class="empty-icon">🛒</div>
          <h4>Your cart is feeling empty</h4>
          <p>Explore top-rated gadgets, athletic sneakers, and apparel!</p>
          <a href="shop.html" class="btn btn-primary" onclick="window.UPCOMER_STORE.closeCartDrawer();">Start Shopping Now →</a>
        </div>
      `;
      footerEl.innerHTML = '';
      return;
    }

    bodyEl.innerHTML = cart.map(item => `
      <div class="drawer-cart-item" data-id="${item.id}" data-variant="${item.variant}">
        <img src="${item.image}" alt="${item.name}" class="drawer-item-img" onerror="this.src='assets/images/products/white_running_sneakers.jpg'">
        <div class="drawer-item-info">
          <div class="drawer-item-brand">${item.brand}</div>
          <h4 class="drawer-item-title"><a href="product.html?id=${item.id}">${item.name}</a></h4>
          <div class="drawer-item-variant">${item.variant} ${item.color ? `· ${item.color}` : ''}</div>
          <div class="drawer-item-price-row">
            <span class="drawer-item-price">$${parseFloat(item.price).toFixed(2)}</span>
            <div class="drawer-qty-stepper">
              <button class="qty-btn minus" onclick="window.UPCOMER_STORE.updateQuantity('${item.id}', '${item.variant}', ${item.quantity - 1})">−</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn plus" onclick="window.UPCOMER_STORE.updateQuantity('${item.id}', '${item.variant}', ${item.quantity + 1})">+</button>
            </div>
          </div>
        </div>
        <button class="drawer-item-remove" title="Remove item" onclick="window.UPCOMER_STORE.removeFromCart('${item.id}', '${item.variant}')">&times;</button>
      </div>
    `).join('');

    footerEl.innerHTML = `
      <div class="drawer-summary-row">
        <span>Subtotal</span>
        <span class="drawer-subtotal-val">$${calculations.subtotal.toFixed(2)}</span>
      </div>
      ${calculations.discountAmount > 0 ? `
        <div class="drawer-summary-row discount">
          <span>Discount (${calculations.coupon.code})</span>
          <span>-$${calculations.discountAmount.toFixed(2)}</span>
        </div>
      ` : ''}
      <p class="drawer-tax-notice">Taxes and shipping calculated at checkout</p>
      <div class="drawer-actions">
        <a href="cart.html" class="btn btn-secondary" onclick="window.UPCOMER_STORE.closeCartDrawer();">View Full Cart</a>
        <a href="checkout.html" class="btn btn-primary" onclick="window.UPCOMER_STORE.closeCartDrawer();">Proceed to Checkout →</a>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     10. QUICK VIEW MODAL
     -------------------------------------------------------------------------- */
  function openQuickView(productId) {
    const product = getCatalogProductById(productId);
    if (!product) return;

    let modal = document.getElementById('upcomerQuickViewModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'upcomerQuickViewModal';
      modal.className = 'quick-view-modal-overlay';
      document.body.appendChild(modal);
    }

    const isWish = isWishlisted(product.id);
    const isComp = isCompared(product.id);
    const isOutOfStock = product.stock === 0;
    const galleryImages = product.images && product.images.length > 0 ? product.images : [product.image];

    modal.innerHTML = `
      <div class="quick-view-dialog">
        <button class="modal-close-btn" onclick="window.UPCOMER_STORE.closeQuickView();">&times;</button>
        <div class="quick-view-grid">
          
          <!-- Left: Gallery -->
          <div class="quick-view-gallery">
            <div class="main-preview-wrap">
              <img src="${galleryImages[0]}" alt="${product.name}" id="qvMainImage" class="qv-main-img">
              ${product.badge ? `<span class="qv-badge">${product.badge}</span>` : ''}
            </div>
            ${galleryImages.length > 1 ? `
              <div class="qv-thumbnails">
                ${galleryImages.map((img, idx) => `
                  <button class="qv-thumb-btn ${idx === 0 ? 'active' : ''}" onclick="document.getElementById('qvMainImage').src='${img}'; document.querySelectorAll('.qv-thumb-btn').forEach(b => b.classList.remove('active')); this.classList.add('active');">
                    <img src="${img}" alt="Thumbnail ${idx + 1}">
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <!-- Right: Product Info -->
          <div class="quick-view-info">
            <div class="qv-brand">${product.brand}</div>
            <h2 class="qv-title">${product.name}</h2>

            <div class="qv-rating-row">
              <div class="qv-stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
              <span class="qv-rating-val">${product.rating.toFixed(1)}</span>
              <span class="qv-reviews">(${product.reviews.toLocaleString()} verified customer reviews)</span>
            </div>

            <div class="qv-price-row">
              <span class="qv-price">$${product.price.toFixed(2)}</span>
              ${product.originalPrice ? `<span class="qv-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
              ${product.discount ? `<span class="qv-discount-pill">-${product.discount}% OFF</span>` : ''}
            </div>

            <p class="qv-description">${product.description}</p>

            ${product.sizes && product.sizes.length > 0 ? `
              <div class="qv-option-group">
                <label class="qv-option-label">${product.variantType || 'Select Size'}:</label>
                <div class="qv-sizes-wrap">
                  ${product.sizes.map((s, i) => `
                    <button class="qv-size-btn ${i === 0 ? 'active' : ''}" onclick="document.querySelectorAll('.qv-size-btn').forEach(b => b.classList.remove('active')); this.classList.add('active');">
                      ${s}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${product.colors && product.colors.length > 0 ? `
              <div class="qv-option-group">
                <label class="qv-option-label">Color Swatch:</label>
                <div class="qv-colors-wrap">
                  ${product.colors.map((c, i) => `
                    <button class="qv-color-btn ${i === 0 ? 'active' : ''}" 
                            style="background-color: ${c.hex};" 
                            title="${c.name}"
                            onclick="document.querySelectorAll('.qv-color-btn').forEach(b => b.classList.remove('active')); this.classList.add('active'); if('${c.img}') document.getElementById('qvMainImage').src='${c.img}';">
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="qv-actions-row">
              <div class="qv-qty-selector">
                <button class="qv-qty-btn" onclick="let inp = document.getElementById('qvQtyInput'); inp.value = Math.max(1, parseInt(inp.value)-1);">−</button>
                <input type="number" id="qvQtyInput" value="1" min="1" max="99" class="qv-qty-input">
                <button class="qv-qty-btn" onclick="let inp = document.getElementById('qvQtyInput'); inp.value = parseInt(inp.value)+1;">+</button>
              </div>

              <button class="btn btn-primary qv-add-cart-btn ${isOutOfStock ? 'disabled' : ''}" 
                      ${isOutOfStock ? 'disabled' : ''}
                      onclick="
                        const selectedSize = document.querySelector('.qv-size-btn.active')?.textContent.trim() || '';
                        const selectedColor = document.querySelector('.qv-color-btn.active')?.getAttribute('title') || '';
                        const qty = parseInt(document.getElementById('qvQtyInput').value, 10) || 1;
                        window.UPCOMER_STORE.addToCart('${product.id}', qty, selectedSize, selectedColor);
                        window.UPCOMER_STORE.closeQuickView();
                      ">
                ${isOutOfStock ? 'Out of Stock' : 'Add to Cart 🛒'}
              </button>

              <button class="qv-wishlist-icon-btn ${isWish ? 'active' : ''}" 
                      title="Toggle Wishlist"
                      onclick="window.UPCOMER_STORE.toggleWishlist('${product.id}'); this.classList.toggle('active');">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="${isWish ? '#ff5722' : 'none'}" stroke="${isWish ? '#ff5722' : 'currentColor'}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
            </div>

            <div class="qv-footer-links">
              <a href="product.html?id=${product.id}" class="qv-full-details-link">View Complete Product Details & Reviews →</a>
            </div>

          </div>
        </div>
      </div>
    `;

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeQuickView();
    });

    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }

  function closeQuickView() {
    const modal = document.getElementById('upcomerQuickViewModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.classList.remove('modal-open');
    }
  }

  /* --------------------------------------------------------------------------
     11. COMPARE FLOATING TRAY & MODAL
     -------------------------------------------------------------------------- */
  function renderCompareFloatingBar() {
    const list = getCompareList();
    let tray = document.getElementById('upcomerCompareTray');

    if (list.length === 0) {
      if (tray) tray.classList.remove('active');
      return;
    }

    if (!tray) {
      tray = document.createElement('div');
      tray.id = 'upcomerCompareTray';
      tray.className = 'compare-floating-tray';
      document.body.appendChild(tray);
    }

    const products = list.map(id => getCatalogProductById(id)).filter(Boolean);

    tray.innerHTML = `
      <div class="compare-tray-inner">
        <div class="compare-tray-items">
          ${products.map(p => `
            <div class="compare-tray-item">
              <img src="${p.image}" alt="${p.name}" class="tray-item-thumb">
              <button class="tray-remove-item" onclick="window.UPCOMER_STORE.removeFromCompare('${p.id}')" title="Remove">&times;</button>
            </div>
          `).join('')}
          ${Array(4 - products.length).fill(0).map(() => `
            <div class="compare-tray-item empty">
              <span>+ Add item</span>
            </div>
          `).join('')}
        </div>
        <div class="compare-tray-actions">
          <button class="btn btn-primary compare-now-btn" onclick="window.UPCOMER_STORE.openCompareModal();">
            Compare (${products.length}/4)
          </button>
          <button class="btn-clear-compare" onclick="window.UPCOMER_STORE.clearCompare();">Clear</button>
        </div>
      </div>
    `;

    tray.classList.add('active');
  }

  function openCompareModal() {
    const list = getCompareList();
    if (list.length === 0) {
      showToast('Please add products to compare first.', 'info');
      return;
    }

    const products = list.map(id => getCatalogProductById(id)).filter(Boolean);

    let modal = document.getElementById('upcomerCompareModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'upcomerCompareModal';
      modal.className = 'compare-modal-overlay';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="compare-modal-dialog">
        <div class="compare-modal-header">
          <h3>Product Comparison Matrix</h3>
          <button class="modal-close-btn" onclick="document.getElementById('upcomerCompareModal').classList.remove('active');">&times;</button>
        </div>
        <div class="compare-modal-table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="feature-col">Feature</th>
                ${products.map(p => `
                  <th class="product-col">
                    <button class="compare-col-remove" onclick="window.UPCOMER_STORE.removeFromCompare('${p.id}'); window.UPCOMER_STORE.openCompareModal();">&times;</button>
                    <img src="${p.image}" alt="${p.name}" class="compare-th-img">
                    <div class="compare-th-brand">${p.brand}</div>
                    <div class="compare-th-title"><a href="product.html?id=${p.id}">${p.name}</a></div>
                    <div class="compare-th-price">$${p.price.toFixed(2)}</div>
                    <button class="btn btn-primary btn-sm" onclick="window.UPCOMER_STORE.addToCart('${p.id}', 1);">Add to Cart</button>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="feature-col">Category</td>
                ${products.map(p => `<td>${p.category} (${p.subcategory || ''})</td>`).join('')}
              </tr>
              <tr>
                <td class="feature-col">Rating & Reviews</td>
                ${products.map(p => `<td>★ ${p.rating.toFixed(1)} (${p.reviews} reviews)</td>`).join('')}
              </tr>
              <tr>
                <td class="feature-col">Availability</td>
                ${products.map(p => `<td><span class="stock-pill ${p.stock > 0 ? 'in' : 'out'}">${p.stock > 0 ? `In Stock (${p.stock} units)` : 'Out of Stock'}</span></td>`).join('')}
              </tr>
              <tr>
                <td class="feature-col">Discount</td>
                ${products.map(p => `<td>${p.discount ? `${p.discount}% OFF` : 'None'}</td>`).join('')}
              </tr>
              <tr>
                <td class="feature-col">Key Features</td>
                ${products.map(p => `<td><ul class="compare-feature-list">${(p.features || [p.description]).map(f => `<li>${f}</li>`).join('')}</ul></td>`).join('')}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });

    modal.classList.add('active');
  }

  /* --------------------------------------------------------------------------
     12. UNIVERSAL LIVE AUTOCOMPLETE SEARCH
     -------------------------------------------------------------------------- */
  function initLiveSearch() {
    const searchInputs = document.querySelectorAll('.master-search-input, #globalSearchInput');
    searchInputs.forEach(input => {
      const wrapper = input.closest('.master-search-wrapper') || input.parentElement;
      let dropdown = wrapper.querySelector('.live-search-dropdown');

      if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.className = 'live-search-dropdown';
        wrapper.appendChild(dropdown);
      }

      const clearBtn = wrapper.querySelector('.search-clear-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          input.value = '';
          clearBtn.style.display = 'none';
          dropdown.style.display = 'none';
          input.focus();
        });
      }

      input.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (clearBtn) clearBtn.style.display = query.length > 0 ? 'block' : 'none';

        if (query.length < 2) {
          dropdown.style.display = 'none';
          return;
        }

        const results = (window.UPCOMER_PRODUCTS && typeof window.UPCOMER_PRODUCTS.searchProducts === 'function')
          ? window.UPCOMER_PRODUCTS.searchProducts(query).slice(0, 5)
          : [];

        if (results.length === 0) {
          dropdown.innerHTML = `
            <div class="search-no-results">
              <span>No products matching "<strong>${query}</strong>"</span>
              <a href="shop.html" class="search-all-link">Browse Full Store Catalog →</a>
            </div>
          `;
          dropdown.style.display = 'block';
          return;
        }

        dropdown.innerHTML = `
          <div class="search-results-header">Matching Products</div>
          <div class="search-items-list">
            ${results.map(p => `
              <a href="product.html?id=${p.id}" class="search-result-item">
                <img src="${p.image}" alt="${p.name}" class="search-thumb">
                <div class="search-details">
                  <div class="search-title">${p.name}</div>
                  <div class="search-meta">
                    <span class="search-brand">${p.brand}</span> · 
                    <span class="search-category">${p.category}</span>
                  </div>
                </div>
                <div class="search-price-wrap">
                  <span class="search-price">$${p.price.toFixed(2)}</span>
                  ${p.discount ? `<span class="search-discount">-${p.discount}%</span>` : ''}
                </div>
              </a>
            `).join('')}
          </div>
          <a href="shop.html?q=${encodeURIComponent(query)}" class="search-view-all">
            View all results for "<strong>${query}</strong>" →
          </a>
        `;
        dropdown.style.display = 'block';
      });

      // Close on outside click
      document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) {
          dropdown.style.display = 'none';
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     13. THEME SWITCHER (LIGHT / DARK)
     -------------------------------------------------------------------------- */
  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    
    const themeIcons = document.querySelectorAll('.theme-icon, #headerThemeIcon');
    themeIcons.forEach(icon => {
      icon.innerHTML = theme === 'dark' 
        ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
        : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
    });

    document.querySelectorAll('#themeToggleBtn, .theme-header-btn').forEach(btn => {
      btn.setAttribute('title', theme === 'dark' ? 'Dark Mode 🌙 (Click for Light)' : 'Light Mode ☀️ (Click for Dark)');
      btn.setAttribute('aria-label', theme === 'dark' ? 'Dark Mode' : 'Light Mode');
    });
  }

  function toggleTheme() {
    const current = document.body.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  /* --------------------------------------------------------------------------
     14. ANNOUNCEMENT BAR & NEWSLETTER
     -------------------------------------------------------------------------- */
  function initAnnouncementBar() {
    const banner = document.getElementById('upcomerAnnouncement');
    if (!banner) return;

    if (localStorage.getItem(ANNOUNCEMENT_KEY) === 'true') {
      banner.style.display = 'none';
      return;
    }

    const closeBtn = banner.querySelector('.announcement-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        banner.style.display = 'none';
        localStorage.setItem(ANNOUNCEMENT_KEY, 'true');
      });
    }
  }

  function subscribeNewsletter(email) {
    if (!email || !email.includes('@') || !email.includes('.')) {
      showToast('Please enter a valid email address.', 'error');
      return false;
    }

    localStorage.setItem(NEWSLETTER_KEY, email);
    showToast('🎉 You are subscribed! Enjoy 10% off with code UPCOMER10', 'success');
    return true;
  }

  /* --------------------------------------------------------------------------
     15. GLOBAL HEADER SYNCHRONIZATION & BADGES
     -------------------------------------------------------------------------- */
  function updateGlobalBadges() {
    const cartCount = getCartCount();
    const wishCount = getWishlistCount();
    const user = getCurrentUser();

    // Cart badges
    const cartBadgeEls = document.querySelectorAll('.global-cart-badge, .cart-count-badge');
    cartBadgeEls.forEach(badge => {
      badge.textContent = cartCount;
      badge.style.display = cartCount > 0 ? 'inline-flex' : 'none';
    });

    // Wishlist badges
    const wishBadgeEls = document.querySelectorAll('.global-wishlist-count, .wishlist-count-badge');
    wishBadgeEls.forEach(badge => {
      badge.textContent = wishCount;
      badge.style.display = wishCount > 0 ? 'inline-flex' : 'none';
    });

    // Account Area in Header (Clean Icon-Only Button - No Cluttered Text)
    const accountAreas = document.querySelectorAll('#headerAccountArea, .header-account-wrapper');
    accountAreas.forEach(area => {
      if (user) {
        area.innerHTML = `
          <button class="header-action-btn account-header-btn" id="accountMenuBtn" type="button" aria-label="My Account" title="Hi, ${user.firstName} — Account & Settings">
            <div class="user-avatar-circle">${user.firstName.charAt(0).toUpperCase()}</div>
          </button>
          <div class="account-dropdown-menu" id="accountDropdownMenu">
            <div class="dropdown-user-header">
              <strong>${user.name}</strong>
              <small>${user.email}</small>
            </div>
            <hr class="dropdown-divider">
            <a href="account.html" class="dropdown-link">👤 My Profile & Settings</a>
            <a href="orders.html" class="dropdown-link">📦 My Orders History</a>
            <a href="wishlist.html" class="dropdown-link">❤️ My Saved Wishlist (${wishCount})</a>
            <a href="addresses.html" class="dropdown-link">📍 Saved Addresses</a>
            <a href="track-order.html" class="dropdown-link">🚚 Track Live Order</a>
            <hr class="dropdown-divider">
            <button class="dropdown-link logout-btn" onclick="window.UPCOMER_STORE.logout();">🚪 Sign Out</button>
          </div>
        `;
      } else {
        area.innerHTML = `
          <button class="header-action-btn account-header-btn" id="accountMenuBtn" type="button" aria-label="Sign In / Account" title="Sign In / Account">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
          <div class="account-dropdown-menu" id="accountDropdownMenu">
            <div class="dropdown-auth-prompt">
              <a href="login.html" class="btn btn-primary btn-sm btn-block">Sign In to Upcomer</a>
              <p class="dropdown-register-text">New customer? <a href="register.html">Start here</a></p>
            </div>
            <hr class="dropdown-divider">
            <a href="orders.html" class="dropdown-link">📦 Your Orders</a>
            <a href="wishlist.html" class="dropdown-link">❤️ Wishlist (${wishCount})</a>
            <a href="track-order.html" class="dropdown-link">🚚 Track Live Order</a>
          </div>
        `;
      }
    });

    // Bind dropdown click toggling
    document.querySelectorAll('.account-header-btn, .account-dropdown-trigger, #accountMenuBtn').forEach(trigger => {
      trigger.onclick = (e) => {
        e.stopPropagation();
        const menu = trigger.parentElement.querySelector('.account-dropdown-menu');
        if (menu) menu.classList.toggle('active');
      };
    });

    document.onclick = (e) => {
      if (!e.target.closest('.header-account-wrapper')) {
        document.querySelectorAll('.account-dropdown-menu').forEach(m => m.classList.remove('active'));
      }
    };
  }

  /* --------------------------------------------------------------------------
     16. GLOBAL NAVIGATION & MEGA MENU
     -------------------------------------------------------------------------- */
  function initMegaMenuAndNav() {
    // Depts trigger
    const deptsBtn = document.getElementById('openDeptsBtn');
    const megaMenu = document.getElementById('allDeptsMegaMenu');

    if (deptsBtn && megaMenu) {
      deptsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = megaMenu.classList.toggle('active');
        deptsBtn.classList.toggle('active', isOpen);
        deptsBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      document.addEventListener('click', (e) => {
        if (!megaMenu.contains(e.target) && !deptsBtn.contains(e.target)) {
          megaMenu.classList.remove('active');
          deptsBtn.classList.remove('active');
          deptsBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Mobile Hamburger & Slide-Out Menu
    const mobileBtn = document.getElementById('mobileMenuBtn');
    let mobileDrawer = document.getElementById('upcomerMobileNav');

    if (mobileBtn) {
      mobileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!mobileDrawer) {
          createMobileNavDOM();
          mobileDrawer = document.getElementById('upcomerMobileNav');
        }
        const isActive = mobileDrawer.classList.toggle('active');
        mobileBtn.classList.toggle('active', isActive);
        document.body.classList.toggle('drawer-open', isActive);
      });
    }

    // Back to top floating button
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      });
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Cart Button Trigger
    document.querySelectorAll('.cart-header-btn, #headerCartBtn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        // If not already on cart.html, open cart drawer
        if (!window.location.pathname.includes('cart.html') && !window.location.pathname.includes('checkout.html')) {
          e.preventDefault();
          openCartDrawer();
        }
      });
    });

    // Support Trigger (Phone Dial / Concierge Modal)
    document.querySelectorAll('.nav-support-link, [data-action="open-support"]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openSupportModal();
      });
    });

    // Theme Toggle Trigger
    document.querySelectorAll('#themeToggleBtn, .theme-header-btn').forEach(btn => {
      btn.addEventListener('click', toggleTheme);
    });
  }

  function openSupportModal() {
    let modal = document.getElementById('upcomerSupportModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'upcomerSupportModal';
      modal.className = 'support-modal-overlay';
      modal.innerHTML = `
        <div class="support-modal-panel">
          <div class="support-modal-header">
            <div class="support-header-title">
              <div class="support-pulse-dot"></div>
              <div>
                <h3>Upcomer 24/7 Concierge Support</h3>
                <p>Live Customer Care Specialist Online • Wait Time: &lt; 30s</p>
              </div>
            </div>
            <button class="support-modal-close" onclick="window.UPCOMER_STORE.closeSupportModal();" aria-label="Close dialog">&times;</button>
          </div>

          <div class="support-modal-body">
            <!-- Main Call Card -->
            <div class="support-call-card">
              <div class="support-call-icon-wrap">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div class="support-call-details">
                <span class="support-call-tag">TOLL-FREE DIRECT DIAL</span>
                <a href="tel:+18005558726" class="support-phone-number">+1 (800) 555-UPCOMER</a>
                <span class="support-call-sub">(+1 800-555-8726) • Priority Phone Desk</span>
              </div>
              <a href="tel:+18005558726" class="btn btn-primary support-call-btn">
                <span>Call Now 📞</span>
              </a>
            </div>

            <!-- Instant Callback Request Form -->
            <div class="support-callback-box">
              <h4>⚡ Request Instant Priority Callback</h4>
              <p>Enter your phone number and an Upcomer customer specialist will call you back within 60 seconds.</p>
              <form class="support-callback-form" onsubmit="window.UPCOMER_STORE.handleCallbackRequest(event);">
                <input type="tel" id="callbackPhoneInput" class="form-input" placeholder="e.g. +1 (555) 019-2834" required>
                <button type="submit" class="btn btn-secondary">Request Call</button>
              </form>
            </div>

            <!-- Other Support Channels -->
            <div class="support-channels-grid">
              <a href="mailto:support@upcomer.com?subject=Upcomer%20Order%20Help" class="support-channel-item">
                <div class="support-channel-icon">✉️</div>
                <div>
                  <strong>Email Support Desk</strong>
                  <small>support@upcomer.com • 2h reply</small>
                </div>
              </a>
              <a href="track-order.html" class="support-channel-item" onclick="window.UPCOMER_STORE.closeSupportModal();">
                <div class="support-channel-icon">📦</div>
                <div>
                  <strong>Live Package Tracker</strong>
                  <small>Track dispatched packages</small>
                </div>
              </a>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSupportModal();
      });
    }

    setTimeout(() => {
      modal.classList.add('active');
    }, 10);
  }

  function closeSupportModal() {
    const modal = document.getElementById('upcomerSupportModal');
    if (modal) {
      modal.classList.remove('active');
    }
  }

  function handleCallbackRequest(e) {
    e.preventDefault();
    const input = document.getElementById('callbackPhoneInput');
    const phone = input ? input.value.trim() : '';
    if (phone) {
      showToast(`📞 Callback scheduled for ${phone}! Our agent is dialing you now...`, 'success');
      if (input) input.value = '';
      setTimeout(() => {
        closeSupportModal();
      }, 1200);
    }
  }

  function createMobileNavDOM() {
    if (document.getElementById('upcomerMobileNav')) return;

    const user = getCurrentUser();
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const nav = document.createElement('div');
    nav.id = 'upcomerMobileNav';
    nav.className = 'mobile-nav-overlay';
    nav.innerHTML = `
      <div class="mobile-nav-panel">
        <div class="mobile-nav-header">
          <a href="index.html" class="mobile-brand">
            <img src="assets/images/logo/upcomer-cropped-logo.png" alt="Upcomer" class="mobile-logo-img">
          </a>
          <button class="mobile-nav-close" aria-label="Close menu">&times;</button>
        </div>

        <div class="mobile-nav-user-bar">
          ${user ? `
            <div class="mobile-user-info">
              <div class="user-avatar-circle">${user.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'}</div>
              <div>
                <strong>${user.name || user.firstName}</strong>
                <small>${user.email}</small>
              </div>
            </div>
          ` : `
            <div class="mobile-auth-actions">
              <a href="login.html" class="btn btn-primary btn-sm">Sign In</a>
              <a href="register.html" class="btn btn-secondary btn-sm">Create Account</a>
            </div>
          `}
        </div>

        <div class="mobile-nav-links">
          <a href="index.html" class="mobile-link">🏠 Home</a>
          <a href="shop.html" class="mobile-link">🛍️ Shop All Products</a>
          <a href="deals.html" class="mobile-link">🔥 Deals & Flash Sales</a>
          <a href="orders.html" class="mobile-link">📦 My Orders</a>
          <a href="wishlist.html" class="mobile-link">❤️ Saved Wishlist</a>
          <a href="cart.html" class="mobile-link">🛒 Shopping Cart</a>
          <a href="track-order.html" class="mobile-link">🚚 Track Live Order</a>
          <a href="#" class="mobile-link" onclick="event.preventDefault(); window.UPCOMER_STORE.openSupportModal();">📞 24/7 Live Support</a>
          ${user ? `<a href="account.html" class="mobile-link">⚙️ Account Settings</a>` : ''}
        </div>

        <div class="mobile-nav-footer">
          <button class="btn btn-secondary btn-block mobile-theme-btn" onclick="window.UPCOMER_STORE.toggleTheme();">
            🌓 Switch Theme
          </button>
          ${user ? `<button class="btn btn-danger btn-block" style="margin-top:8px;" onclick="window.UPCOMER_STORE.logout();">Sign Out</button>` : ''}
        </div>
      </div>
    `;

    const closeNav = () => {
      nav.classList.remove('active');
      if (mobileBtn) mobileBtn.classList.remove('active');
      document.body.classList.remove('drawer-open');
    };

    nav.addEventListener('click', (e) => {
      if (e.target === nav) closeNav();
    });

    nav.querySelector('.mobile-nav-close')?.addEventListener('click', closeNav);

    document.body.appendChild(nav);
  }

  /* --------------------------------------------------------------------------
     17. GLOBAL INITIALIZATION
     -------------------------------------------------------------------------- */
  function init() {
    applyTheme(getPreferredTheme());
    updateGlobalBadges();
    renderCompareFloatingBar();
    initLiveSearch();
    initAnnouncementBar();
    initMegaMenuAndNav();

    // Escape key closes modals and drawers
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeQuickView();
        closeCartDrawer();
        const compareModal = document.getElementById('upcomerCompareModal');
        if (compareModal) compareModal.classList.remove('active');
        const mobileNav = document.getElementById('upcomerMobileNav');
        if (mobileNav) {
          mobileNav.classList.remove('active');
          document.body.classList.remove('drawer-open');
        }
      }
    });
  }

  // Self-execute on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Global Export
  window.UPCOMER_STORE = {
    // Cart
    getCart,
    saveCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount,
    getCartSubtotal,
    getCartCalculations,
    applyCoupon,
    getAppliedCoupon,
    removeCoupon,
    openCartDrawer,
    closeCartDrawer,
    renderMiniCartDrawer,

    // Wishlist
    getWishlist,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
    moveWishlistToCart,
    getWishlistCount,

    // Compare
    getCompareList,
    isCompared,
    toggleCompare,
    removeFromCompare,
    clearCompare,
    openCompareModal,

    // Recently Viewed
    getRecentlyViewed,
    addToRecentlyViewed,

    // Auth & Addresses
    getCurrentUser,
    isLoggedIn,
    login,
    register,
    logout,
    updateProfile,
    getSavedAddresses,
    saveAddress,
    deleteAddress,

    // Orders
    getOrders,
    getOrderById,
    createOrder,

    // UI Widgets
    showToast,
    openQuickView,
    closeQuickView,
    openSupportModal,
    closeSupportModal,
    handleCallbackRequest,
    toggleTheme,
    subscribeNewsletter,
    updateGlobalBadges
  };

})(window);
