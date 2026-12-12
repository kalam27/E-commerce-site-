import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_ORDERS, PRODUCTS } from '../data/catalog';
import {
  CartItem,
  CategorySlug,
  Order,
  PaymentMethod,
  Product,
  RouteView,
  ShippingDetails,
  UserAccount,
} from '../types/store';

interface UpiDetails {
  upiId: string;
  upiApp: string;
}

interface StoreContextValue {
  route: RouteView;
  navigate: (nextRoute: RouteView) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  shippingFee: number;
  estimatedTax: number;
  cartTotal: number;
  addToCart: (productId: number, quantity?: number, redirectToCheckout?: boolean) => void;
  updateCartQty: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  orders: Order[];
  placeOrder: (
    shipping: ShippingDetails,
    paymentMethod: PaymentMethod,
    upiDetails?: UpiDetails
  ) => Order;
  user: UserAccount | null;
  login: (email: string, name?: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  getProductById: (id: number) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;
}

const CART_STORAGE_KEY = 'novamart_cart_inr_v1';
const ORDERS_STORAGE_KEY = 'novamart_orders_inr_v1';
const USER_STORAGE_KEY = 'novamart_user_v1';

const DEFAULT_ROUTE: RouteView = {
  page: 'home',
};

function parseHashToRoute(hash: string): RouteView {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return DEFAULT_ROUTE;

  const [pathPart, queryPart] = cleaned.split('?');
  const params = new URLSearchParams(queryPart || '');

  if (pathPart === 'home') return { page: 'home' };
  if (pathPart === 'products') {
    const category = params.get('category') as CategorySlug | null;
    const query = params.get('q') || undefined;
    const offersOnly = params.get('offers') === '1';
    return {
      page: 'products',
      category: category || undefined,
      query,
      offersOnly,
    };
  }
  if (pathPart.startsWith('product/')) {
    const slug = pathPart.replace('product/', '');
    if (PRODUCTS.some((p) => p.slug === slug)) {
      return { page: 'product', slug };
    }
    return DEFAULT_ROUTE;
  }
  if (pathPart === 'cart') return { page: 'cart' };
  if (pathPart === 'checkout') return { page: 'checkout' };
  if (pathPart === 'orders') return { page: 'orders' };
  if (pathPart === 'login') return { page: 'login' };
  if (pathPart === 'register') return { page: 'register' };
  if (pathPart === 'about') return { page: 'about' };
  if (pathPart === 'contact') return { page: 'contact' };

  return DEFAULT_ROUTE;
}

function routeToHash(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return '#/home';
    case 'product':
      return `#/product/${route.slug}`;
    case 'products': {
      const params = new URLSearchParams();
      if (route.category) params.set('category', route.category);
      if (route.query) params.set('q', route.query);
      if (route.offersOnly) params.set('offers', '1');
      const qs = params.toString();
      return qs ? `#/products?${qs}` : '#/products';
    }
    case 'cart':
      return '#/cart';
    case 'checkout':
      return '#/checkout';
    case 'orders':
      return '#/orders';
    case 'login':
      return '#/login';
    case 'register':
      return '#/register';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
  }
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteView>(() => parseHashToRoute(window.location.hash));

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as CartItem[];
    } catch {
      // Fallback to empty cart
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Order[];
    } catch {
      // Fallback to initial orders
    }
    return INITIAL_ORDERS;
  });

  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as UserAccount;
    } catch {
      // Fallback to logged out
    }
    return null;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let pageTitle = 'HAROBA';
    if (route.page === 'product') {
      const product = PRODUCTS.find((p) => p.slug === route.slug);
      pageTitle = product ? `${product.name} | HAROBA` : 'Product Detail | HAROBA';
    } else if (route.page === 'home') {
      pageTitle = 'HAROBA | Flagship Electronics, Furniture, Laptops & Fashion';
    } else if (route.page === 'products') {
      pageTitle = route.offersOnly ? 'Special Offers | HAROBA' : 'All Products | HAROBA';
    } else if (route.page === 'cart') {
      pageTitle = 'Shopping Cart | HAROBA';
    } else if (route.page === 'checkout') {
      pageTitle = 'Checkout | HAROBA';
    } else if (route.page === 'orders') {
      pageTitle = 'Track Your Orders | HAROBA';
    } else if (route.page === 'login') {
      pageTitle = 'Sign In | HAROBA';
    } else if (route.page === 'register') {
      pageTitle = 'Create Account | HAROBA';
    } else if (route.page === 'about') {
      pageTitle = 'About Us | HAROBA';
    } else if (route.page === 'contact') {
      pageTitle = 'Contact Support | HAROBA';
    }
    document.title = pageTitle;
  }, [route]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback((nextRoute: RouteView) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const getProductById = useCallback(
    (id: number) => PRODUCTS.find((p) => p.id === id),
    []
  );

  const getProductBySlug = useCallback(
    (slug: string) => PRODUCTS.find((p) => p.slug === slug),
    []
  );

  const addToCart = useCallback(
    (productId: number, quantity = 1, redirectToCheckout = false) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + quantity);
          return prev.map((item) =>
            item.productId === productId ? { ...item, quantity: nextQty } : item
          );
        }
        return [...prev, { productId, quantity: Math.min(product.stock, Math.max(1, quantity)) }];
      });

      if (redirectToCheckout) {
        navigate({ page: 'checkout' });
      } else {
        showToast(`Added ${quantity} × ${product.name} to your cart`);
      }
    },
    [navigate, showToast]
  );

  const updateCartQty = useCallback((productId: number, quantity: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      showToast(`Removed ${product.name} from cart`);
      return;
    }
    const clamped = Math.min(product.stock, quantity);
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: clamped } : item
      )
    );
  }, [showToast]);

  const removeFromCart = useCallback(
    (productId: number) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) {
        showToast(`Removed ${product.name} from cart`);
      }
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [cart]
  );

  const shippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= 999 ? 0 : 79;
  }, [cartSubtotal]);

  const estimatedTax = useMemo(() => Math.round(cartSubtotal * 0.18), [cartSubtotal]);

  const cartTotal = useMemo(
    () => Math.round(cartSubtotal + shippingFee + estimatedTax),
    [cartSubtotal, shippingFee, estimatedTax]
  );

  const placeOrder = useCallback(
    (
      shipping: ShippingDetails,
      paymentMethod: PaymentMethod,
      upiDetails?: UpiDetails
    ): Order => {
      const orderItems = cart
        .map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.productId);
          if (!product) return null;
          return {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            imageUrl: product.imageUrl,
            unitPrice: product.price,
            quantity: item.quantity,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

      const newOrder: Order = {
        id: `NM-${Math.floor(10500 + Math.random() * 89000)}`,
        createdAt: new Date().toISOString(),
        status: 'Processing',
        paymentMethod,
        upiId: paymentMethod === 'UPI' ? upiDetails?.upiId : undefined,
        upiApp: paymentMethod === 'UPI' ? upiDetails?.upiApp : undefined,
        shipping,
        items: orderItems,
        subtotal: Math.round(cartSubtotal),
        shippingFee,
        tax: estimatedTax,
        total: cartTotal,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${newOrder.id} confirmed!`);
      return newOrder;
    },
    [cart, cartSubtotal, cartTotal, estimatedTax, shippingFee, showToast]
  );

  const login = useCallback(
    (email: string, name?: string) => {
      const displayName =
        name ||
        email
          .split('@')[0]
          .replace(/[._-]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
      setUser({
        id: `usr_${Date.now()}`,
        name: displayName,
        email,
        memberSince: 'December 2026',
      });
      showToast(`Welcome back, ${displayName}`);
    },
    [showToast]
  );

  const register = useCallback(
    (name: string, email: string) => {
      setUser({
        id: `usr_${Date.now()}`,
        name,
        email,
        memberSince: 'December 2026',
      });
      showToast(`Account created for ${name}`);
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out of your HAROBA account');
  }, [showToast]);

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      cart,
      cartCount,
      cartSubtotal,
      shippingFee,
      estimatedTax,
      cartTotal,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      orders,
      placeOrder,
      user,
      login,
      register,
      logout,
      toastMessage,
      showToast,
      getProductById,
      getProductBySlug,
    }),
    [
      route,
      navigate,
      cart,
      cartCount,
      cartSubtotal,
      shippingFee,
      estimatedTax,
      cartTotal,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      orders,
      placeOrder,
      user,
      login,
      register,
      logout,
      toastMessage,
      showToast,
      getProductById,
      getProductBySlug,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
