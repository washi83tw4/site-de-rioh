import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User, Order, Review, Coupon, Category } from '../types';
import { FallbackDatabase } from '../lib/supabase';

interface AppContextType {
  activeRoute: string;
  selectedProductId: string | null;
  navigateTo: (route: string, productId?: string | null) => void;
  products: Product[];
  currentProductReviews: Review[];
  cart: CartItem[];
  favorites: string[]; // List of product IDs
  currentUser: User | null;
  orders: Order[];
  coupon: Coupon | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Authentication Actions
  login: (email: string, password?: string) => Promise<boolean>;
  register: (name: string, email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  updateProfileAddress: (address: any) => void;

  // Cart Actions
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  // Favorites Actions
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;

  // Checkout Actions
  createOrder: (paymentMethod: Order['paymentMethod'], address: any) => Promise<Order>;

  // Admin Actions
  adminAddProduct: (product: Product) => void;
  adminUpdateProduct: (product: Product) => void;
  adminDeleteProduct: (productId: string) => void;
  adminUpdateOrderStatus: (orderId: string, status: Order['status']) => void;

  // Reviews Actions
  submitReview: (comment: string, rating: number) => void;
  
  // Global Toast/Alert
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  clearToast: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeRoute, setActiveRoute] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // States
  const [products, setProducts] = useState<Product[]>([]);
  const [currentProductReviews, setCurrentProductReviews] = useState<Review[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Custom Toast Notifier
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Load Initial Data
  useEffect(() => {
    // Products
    const loadedProducts = FallbackDatabase.getProducts();
    setProducts(loadedProducts);

    // Cart loading
    const savedCart = localStorage.getItem('aura_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        setCart([]);
      }
    }

    // Favorites loading
    const savedFavs = localStorage.getItem('aura_favorites');
    if (savedFavs) {
      try {
        setFavorites(JSON.parse(savedFavs));
      } catch (e) {
        setFavorites([]);
      }
    }

    // User session recovery
    const savedUser = localStorage.getItem('aura_user_session');
    if (savedUser) {
      try {
        let u = JSON.parse(savedUser);
        // Sync with FallbackDatabase to fetch latest profile details (e.g. revised natural avatarUrl)
        const databaseUser = FallbackDatabase.getUsers().find(user => user.id === u.id);
        if (databaseUser) {
          u = { ...u, avatarUrl: databaseUser.avatarUrl, name: databaseUser.name };
          localStorage.setItem('aura_user_session', JSON.stringify(u));
        }
        setCurrentUser(u);
        // Refresh session orders
        const allOrders = FallbackDatabase.getOrders();
        setOrders(allOrders.filter((o: Order) => o.userId === u.id || u.isAdmin));
      } catch (e) {
        setCurrentUser(null);
      }
    } else {
      // Auto login a default demo user to make the playground beautiful immediately
      const demoUser = FallbackDatabase.getUsers().find(u => u.id === 'usr_demo');
      if (demoUser) {
        setCurrentUser(demoUser);
        localStorage.setItem('aura_user_session', JSON.stringify(demoUser));
        const allOrders = FallbackDatabase.getOrders();
        setOrders(allOrders.filter((o: Order) => o.userId === demoUser.id));
      }
    }
  }, []);

  // Sync Cart with Storage
  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  // Sync Favorites with Storage
  useEffect(() => {
    localStorage.setItem('aura_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Handle detailed product review loading when product selected
  useEffect(() => {
    if (selectedProductId) {
      const revs = FallbackDatabase.getReviews(selectedProductId);
      setCurrentProductReviews(revs);
    } else {
      setCurrentProductReviews([]);
    }
  }, [selectedProductId, products]);

  // Refresh orders when Admin edits or current user active
  const refreshOrders = (user: User | null = currentUser) => {
    const allOrders = FallbackDatabase.getOrders();
    if (user) {
      if (user.isAdmin) {
        setOrders(allOrders);
      } else {
        setOrders(allOrders.filter(o => o.userId === user.id));
      }
    } else {
      setOrders([]);
    }
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
  };

  const clearToast = () => setToast(null);

  // Auto-hide toast after 4 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        clearToast();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const navigateTo = (route: string, productId: string | null = null) => {
    setActiveRoute(route);
    setSelectedProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Quick logs if needed
    if (route === 'products' && !productId) {
      // reset specific search triggers
    }
  };

  // Auth Operations
  const login = async (email: string, password?: string): Promise<boolean> => {
    // Simulate lookup in users table
    const users = FallbackDatabase.getUsers();
    const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    
    if (matchedUser) {
      setCurrentUser(matchedUser);
      localStorage.setItem('aura_user_session', JSON.stringify(matchedUser));
      refreshOrders(matchedUser);
      showToast(`Bem-vindo de volta, ${matchedUser.name}!`, 'success');
      navigateTo('home');
      return true;
    } else {
      // Create user on-the-fly to facilitate client onboarding
      const guestName = email.split('@')[0];
      const newUser: User = {
        id: `usr_${Date.now()}`,
        email: email,
        name: guestName.charAt(0).toUpperCase() + guestName.slice(1),
        isAdmin: email.toLowerCase().includes('admin'),
        createdAt: new Date().toISOString().split('T')[0]
      };
      FallbackDatabase.saveUser(newUser);
      setCurrentUser(newUser);
      localStorage.setItem('aura_user_session', JSON.stringify(newUser));
      refreshOrders(newUser);
      showToast(`Conta criada com sucesso! Boas-vindas, ${newUser.name}!`, 'success');
      navigateTo('home');
      return true;
    }
  };

  const register = async (name: string, email: string, password?: string): Promise<boolean> => {
    const users = FallbackDatabase.getUsers();
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    
    if (existing) {
      showToast('Este endereço de email já está cadastrado', 'error');
      return false;
    }

    const newUser: User = {
      id: `usr_${Date.now()}`,
      email: email.trim(),
      name: name.trim(),
      isAdmin: email.toLowerCase().includes('admin'),
      createdAt: new Date().toISOString().split('T')[0]
    };

    FallbackDatabase.saveUser(newUser);
    setCurrentUser(newUser);
    localStorage.setItem('aura_user_session', JSON.stringify(newUser));
    refreshOrders(newUser);
    showToast(`Conta criada com sucesso! Olá, ${newUser.name}!`, 'success');
    navigateTo('home');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('aura_user_session');
    setOrders([]);
    setCart([]);
    showToast('Sessão encerrada com sucesso', 'info');
    navigateTo('home');
  };

  const updateProfileAddress = (address: any) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, address };
    setCurrentUser(updatedUser);
    localStorage.setItem('aura_user_session', JSON.stringify(updatedUser));
    FallbackDatabase.saveUser(updatedUser);
    showToast('Endereço de entrega atualizado!', 'success');
  };

  // Cart Operations
  const addToCart = (product: Product, quantity: number = 1, color?: string, size?: string) => {
    if (product.stock <= 0) {
      showToast('Ops! Produto esgotado temporariamente.', 'error');
      return;
    }

    setCart(prev => {
      const existingIdx = prev.findIndex(item => 
        item.product.id === product.id && 
        item.selectedColor === color && 
        item.selectedSize === size
      );

      if (existingIdx >= 0) {
        const item = prev[existingIdx];
        const newQty = item.quantity + quantity;
        if (newQty > product.stock) {
          showToast(`Desculpe, limite de estoque atingido (${product.stock} unidades disponíveis).`, 'info');
          const maxedCart = [...prev];
          maxedCart[existingIdx].quantity = product.stock;
          return maxedCart;
        }
        const updated = [...prev];
        updated[existingIdx].quantity = newQty;
        showToast(`${product.name} atualizado no carrinho!`, 'success');
        return updated;
      } else {
        showToast(`${product.name} adicionado ao carrinho!`, 'success');
        return [...prev, { product, quantity, selectedColor: color, selectedSize: size }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    showToast('Produto removido do carrinho.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.product.id === productId);
      if (idx >= 0) {
        const item = prev[idx];
        if (quantity > item.product.stock) {
          showToast(`Apenas ${item.product.stock} unidades disponíveis no estoque.`, 'info');
          quantity = item.product.stock;
        }
        if (quantity <= 0) {
          const removed = prev.filter(p => p.product.id !== productId);
          showToast('Produto removido do carrinho.', 'info');
          return removed;
        }
        const updated = [...prev];
        updated[idx].quantity = quantity;
        return updated;
      }
      return prev;
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string): boolean => {
    const formatted = code.toUpperCase().trim();
    if (formatted === 'AURA10') {
      setCoupon({ code: 'AURA10', discountPercent: 10 });
      showToast('Cupom AURA10 aplicado (10% de desconto)!', 'success');
      return true;
    } else if (formatted === 'WELCOME5') {
      setCoupon({ code: 'WELCOME5', discountPercent: 5 });
      showToast('Cupom WELCOME5 aplicado (5% de desconto)!', 'success');
      return true;
    } else {
      showToast('Cupom inválido ou expirado.', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    showToast('Cupom removido.', 'info');
  };

  // Favorites Operations
  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const exists = prev.includes(productId);
      const prod = products.find(p => p.id === productId);
      if (exists) {
        showToast(`${prod?.name || 'Item'} removido dos favoritos.`, 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast(`${prod?.name || 'Item'} adicionado aos favoritos!`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isFavorite = (productId: string) => {
    return favorites.includes(productId);
  };

  // Checkout Operations
  const createOrder = async (paymentMethod: Order['paymentMethod'], address: any): Promise<Order> => {
    if (!currentUser) {
      throw new Error('Você precisa estar logado para finalizar o pedido');
    }
    if (cart.length === 0) {
      throw new Error('Seu carrinho está vazio');
    }

    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const shippingCost = subtotal > 500 ? 0 : 25; // Grátis para pedidos acima de R$ 500
    const discountPercent = coupon ? coupon.discountPercent : 0;
    const discount = Number((subtotal * (discountPercent / 100)).toFixed(2));
    const total = subtotal + shippingCost - discount;

    const newOrder: Order = {
      id: `ord_${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      items: [...cart],
      subtotal,
      shippingCost,
      discount,
      total,
      status: 'pending',
      paymentMethod,
      address,
      date: new Date().toISOString().split('T')[0],
      invoiceNumber: `NF-${Math.floor(100000 + Math.random() * 900000)}`
    };

    // Save in fall back db
    FallbackDatabase.createOrder(newOrder);
    
    // Clear cart and coupons
    setCart([]);
    setCoupon(null);
    
    // Refresh products list (since stock decreased)
    setProducts(FallbackDatabase.getProducts());
    
    // Refresh orders for user
    refreshOrders(currentUser);
    
    showToast('Pedido realizado com sucesso!', 'success');
    
    return newOrder;
  };

  // Administrative Actions
  const adminAddProduct = (product: Product) => {
    FallbackDatabase.saveProduct(product);
    setProducts(FallbackDatabase.getProducts());
    showToast(`Produto "${product.name}" adicionado com sucesso!`, 'success');
  };

  const adminUpdateProduct = (product: Product) => {
    FallbackDatabase.saveProduct(product);
    setProducts(FallbackDatabase.getProducts());
    showToast(`Produto "${product.name}" atualizado com sucesso!`, 'success');
  };

  const adminDeleteProduct = (productId: string) => {
    const prod = products.find(p => p.id === productId);
    FallbackDatabase.deleteProduct(productId);
    setProducts(FallbackDatabase.getProducts());
    showToast(`Produto "${prod?.name || 'Item'}" removido com sucesso!`, 'success');
  };

  const adminUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    const updated = FallbackDatabase.updateOrderStatus(orderId, status);
    if (currentUser) {
      refreshOrders(currentUser);
    }
    showToast(`Status do pedido atualizado para: ${status}`, 'success');
  };

  // Review Submission
  const submitReview = (comment: string, rating: number) => {
    if (!currentUser || !selectedProductId) {
      showToast('Você precisa fazer login para enviar uma avaliação.', 'error');
      return;
    }

    const review: Review = {
      id: `rev_${Date.now()}`,
      productId: selectedProductId,
      userName: currentUser.name,
      userAvatar: currentUser.avatarUrl,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    FallbackDatabase.addReview(review);
    
    // Refresh local reviews and products statistics
    setCurrentProductReviews(FallbackDatabase.getReviews(selectedProductId));
    setProducts(FallbackDatabase.getProducts());
    showToast('Avaliação enviada com sucesso! Obrigado.', 'success');
  };

  return (
    <AppContext.Provider value={{
      activeRoute,
      selectedProductId,
      navigateTo,
      products,
      currentProductReviews,
      cart,
      favorites,
      currentUser,
      orders,
      coupon,
      searchQuery,
      setSearchQuery,
      login,
      register,
      logout,
      updateProfileAddress,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      toggleFavorite,
      isFavorite,
      createOrder,
      adminAddProduct,
      adminUpdateProduct,
      adminDeleteProduct,
      adminUpdateOrderStatus,
      submitReview,
      toast,
      showToast,
      clearToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
