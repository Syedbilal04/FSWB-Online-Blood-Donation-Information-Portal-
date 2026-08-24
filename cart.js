/**
 * cart.js — Shared cart management module using localStorage.
 * Used across Products, Cart, and Payment pages.
 */

const Cart = (() => {
  const STORAGE_KEY = 'bloodbridge_cart';

  // ===== Product catalog =====
  const PRODUCTS = [
    {
      id: 1,
      name: 'Blood Donation Kit',
      category: 'Essentials',
      price: 29.99,
      oldPrice: 39.99,
      emoji: '🩸',
      badge: 'sale',
      rating: 4.8,
      reviews: 124,
      desc: 'Complete donation kit with sterile collection bag, tubes, antiseptic wipes, and donor guide.',
    },
    {
      id: 2,
      name: 'First Aid Kit Pro',
      category: 'Safety',
      price: 45.00,
      oldPrice: null,
      emoji: '🏥',
      badge: 'popular',
      rating: 4.9,
      reviews: 289,
      desc: 'Professional-grade first aid kit with bandages, gauze, splints, and emergency supplies.',
    },
    {
      id: 3,
      name: 'Iron Supplement Pack',
      category: 'Health',
      price: 18.50,
      oldPrice: 24.00,
      emoji: '💊',
      badge: 'sale',
      rating: 4.6,
      reviews: 95,
      desc: 'Premium iron supplements to boost hemoglobin levels. 90-day supply with vitamin C for better absorption.',
    },
    {
      id: 4,
      name: 'Donor Hero T-Shirt',
      category: 'Merchandise',
      price: 22.00,
      oldPrice: null,
      emoji: '👕',
      badge: 'new',
      rating: 4.7,
      reviews: 56,
      desc: 'Premium cotton t-shirt with the BloodBridge donor hero design. Available in all sizes.',
    },
    {
      id: 5,
      name: 'Health Check Kit',
      category: 'Health',
      price: 34.99,
      oldPrice: null,
      emoji: '📋',
      badge: null,
      rating: 4.5,
      reviews: 78,
      desc: 'At-home health screening kit including hemoglobin test strips, blood pressure log, and BMI calculator.',
    },
    {
      id: 6,
      name: 'Digital BP Monitor',
      category: 'Devices',
      price: 59.99,
      oldPrice: 79.99,
      emoji: '🩺',
      badge: 'sale',
      rating: 4.9,
      reviews: 312,
      desc: 'FDA-approved digital blood pressure monitor with large LCD display, memory for 120 readings.',
    },
    {
      id: 7,
      name: 'Hydration Bottle',
      category: 'Essentials',
      price: 15.00,
      oldPrice: null,
      emoji: '💧',
      badge: 'new',
      rating: 4.4,
      reviews: 43,
      desc: 'BPA-free 1L hydration bottle with time markers. Stay hydrated before and after donation.',
    },
    {
      id: 8,
      name: 'Donor ID Lanyard',
      category: 'Merchandise',
      price: 8.99,
      oldPrice: 12.99,
      emoji: '🪪',
      badge: 'popular',
      rating: 4.3,
      reviews: 167,
      desc: 'Official BloodBridge donor ID lanyard with breakaway clip and clear badge holder.',
    },
  ];

  // ===== Helpers =====
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  // ===== Public API =====
  function addItem(productId, qty = 1) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty });
    }

    saveCart(cart);
    showToast('Added to cart!');
  }

  function removeItem(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
  }

  function updateQty(productId, qty) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      saveCart(cart);
    }
  }

  function getItems() {
    const cart = getCart();
    return cart.map(cartItem => {
      const product = PRODUCTS.find(p => p.id === cartItem.id);
      return product ? { ...product, qty: cartItem.qty } : null;
    }).filter(Boolean);
  }

  function getCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getSubtotal() {
    return getItems().reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
    updateCartBadge();
  }

  function getProduct(id) {
    return PRODUCTS.find(p => p.id === id);
  }

  function getAllProducts() {
    return [...PRODUCTS];
  }

  // ===== Cart badge in nav =====
  function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-count');
    const count = getCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.setAttribute('data-count', count);
    });
  }

  // ===== Toast notification =====
  function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast__icon">✅</span> ${message}`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 2500);
  }

  // Init badge on load
  document.addEventListener('DOMContentLoaded', updateCartBadge);

  return {
    addItem,
    removeItem,
    updateQty,
    getItems,
    getCount,
    getSubtotal,
    clear,
    getProduct,
    getAllProducts,
    updateCartBadge,
    showToast,
    PRODUCTS,
  };
})();
