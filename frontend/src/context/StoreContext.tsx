import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { CartItem, CheckoutDraft, Customer, Order, OrderStatus, Payment, Prescription, Product } from '../types';
import { useAuth } from './AuthContext';
import * as api from '../api/api';

const CART_KEY = 'vpc-cart-v2';
const DRAFT_KEY = 'vpc-draft-v2';

const defaultDraft: CheckoutDraft = {
  address: '',
  paymentMethod: 'UPI',
  notes: '',
  requiresPrescription: false,
};

export const getDiscount = (total: number) => {
  if (total > 100000) return 0.5;
  if (total >= 51000) return 0.45;
  if (total >= 31000) return 0.4;
  if (total >= 16000) return 0.35;
  if (total >= 6000) return 0.3;
  if (total >= 2000) return 0.2;
  return 0;
};

const DEFAULT_CATEGORIES = [
  'Spagiric Medicine',
  'Dilution Medicine',
  'Compound Medicine',
  'Patient Medicine',
  'Special Medicines',
  'Tonics & Syrups'
];

type StoreContextValue = {
  products: Product[];
  cart: CartItem[];
  customers: Customer[];
  orders: Order[];
  prescriptions: Prescription[];
  payments: Payment[];
  checkoutDraft: CheckoutDraft;
  selectedOrderId: string | null;
  currentOrder: Order | null;
  cartItemsDetailed: Array<{ product: Product; quantity: number; lineTotal: number }>;
  cartCount: number;
  cartSubtotal: number;
  cartTotal: number;
  discount: number;
  lowStockProducts: Product[];
  customerOrders: Order[];
  categories: string[];
  loading: boolean;

  getProductById: (id: string) => Product | undefined;
  getOrderById: (id: string) => Order | undefined;
  getPrescriptionByOrderId: (orderId: string) => Prescription | undefined;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  saveCheckoutDraft: (draft: Partial<CheckoutDraft>) => void;
  refreshData: () => Promise<void>;

  createProduct: (payload: Omit<Product, 'id'>) => Promise<string>;
  updateProduct: (id: string, payload: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  createOrderFromCart: () => Promise<Order | null>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  updateOrder: (orderId: string, updates: Partial<Order>) => Promise<void>;
  cancelOrder: (orderId: string) => Promise<void>;
  attachPrescriptionToOrder: (orderId: string, payload: { fileName: string; imageUrl: string }) => Promise<void>;
  reviewPrescription: (prescriptionId: string, status: 'Approved' | 'Rejected') => Promise<void>;
  recordPayment: (orderId: string, method: Payment['method']) => Promise<void>;
  setSelectedOrderId: (orderId: string | null) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = window.localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [checkoutDraft, setCheckoutDraft] = useState<CheckoutDraft>(() => {
    const saved = window.localStorage.getItem(DRAFT_KEY);
    return saved ? JSON.parse(saved) : defaultDraft;
  });
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { window.localStorage.setItem(DRAFT_KEY, JSON.stringify(checkoutDraft)); }, [checkoutDraft]);

  const fetchData = useCallback(async () => {
    try {
      // Products are public
      const prods = await api.getAllProducts();
      setProducts(prods);

      if (user?.role === 'admin') {
        const [allOrders, allCustomers, allPrescriptions, allPayments] = await Promise.all([
          api.getAllOrders(),
          api.getAllCustomers(),
          api.getPendingPrescriptions(),
          api.getAllPayments(),
        ]);
        setOrders(allOrders);
        setCustomers(allCustomers);
        setPrescriptions(allPrescriptions);
        setPayments(allPayments);
      } else if (user?.id) {
        const [myOrders, myPrescriptions] = await Promise.all([
          api.getCustomerOrders(),
          api.getPendingPrescriptions(),
        ]);
        setOrders(myOrders);
        setPrescriptions(myPrescriptions);
        setCustomers([]);
        setPayments([]);
      } else {
        setOrders([]);
        setPrescriptions([]);
        setCustomers([]);
        setPayments([]);
      }
    } catch (err) {
      console.error('Failed to fetch store data:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Cart helpers
  const cartItemsDetailed = useMemo(() =>
    cart.map(item => {
      const product = products.find(p => p.id === item.productId);
      if (!product) return null;
      return { product, quantity: item.quantity, lineTotal: product.price * item.quantity };
    }).filter(Boolean) as Array<{ product: Product; quantity: number; lineTotal: number }>,
    [cart, products]
  );

  const cartSubtotal = cartItemsDetailed.reduce((sum, item) => sum + item.lineTotal, 0);
  const discount = getDiscount(cartSubtotal);
  const cartTotal = Math.round(cartSubtotal * (1 - discount));
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockProducts = products.filter(p => p.stock <= 20);
  const currentOrder = orders.find(o => o.id === selectedOrderId) ?? null;
  const customerOrders = user ? orders.filter(o => o.customerId === user.id) : [];

  const categories = useMemo(() => {
    const cats = new Set<string>();
    DEFAULT_CATEGORIES.forEach(c => cats.add(c));
    products.forEach(p => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats);
  }, [products]);

  const getProductById = (id: string) => products.find(p => p.id === id);
  const getOrderById = (id: string) => orders.find(o => o.id === id);
  const getPrescriptionByOrderId = (orderId: string) => prescriptions.find(p => p.orderId === orderId);

  const addToCart = (productId: string, quantity = 1) => {
    setCart(curr => {
      const existing = curr.find(item => item.productId === productId);
      if (existing) return curr.map(item => item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item);
      return [...curr, { productId, quantity }];
    });
  };
  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) { setCart(curr => curr.filter(item => item.productId !== productId)); return; }
    setCart(curr => curr.map(item => item.productId === productId ? { ...item, quantity } : item));
  };
  const removeFromCart = (productId: string) => setCart(curr => curr.filter(item => item.productId !== productId));
  const clearCart = () => setCart([]);
  const saveCheckoutDraft = (draft: Partial<CheckoutDraft>) => setCheckoutDraft(curr => ({ ...curr, ...draft }));

  const createProduct = async (payload: Omit<Product, 'id'>) => {
    const id = await api.createProduct(payload);
    await fetchData();
    return id;
  };
  const updateProduct = async (id: string, payload: Partial<Product>) => {
    await api.updateProduct(id, payload);
    await fetchData();
  };
  const deleteProduct = async (id: string) => {
    await api.deleteProduct(id);
    await fetchData();
  };

  const createOrderFromCart = async (): Promise<Order | null> => {
    if (!cartItemsDetailed.length || !user) return null;
    const requiresPrescription = cartItemsDetailed.some(item => item.product.prescriptionRequired);

    const orderPayload = {
      orderNumber: '',
      customerId: user.id,
      items: cartItemsDetailed.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
        unitPrice: item.product.price,
      })),
      subtotal: cartSubtotal,
      discountRate: discount,
      total: cartTotal,
      status: 'Draft' as OrderStatus,
      address: checkoutDraft.address,
      notes: checkoutDraft.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      prescriptionId: null,
    };

    try {
      const orderId = await api.createOrder({ ...orderPayload, requiresPrescription } as any);
      setSelectedOrderId(orderId);
      clearCart();
      await fetchData();
      const newOrder = orders.find(o => o.id === orderId) || { ...orderPayload, id: orderId } as Order;
      return newOrder;
    } catch (err) {
      console.error('Order creation failed:', err);
      return null;
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    await api.updateOrderStatus(orderId, { status, updatedAt: new Date().toISOString() });
    await fetchData();
  };
  const updateOrder = async (orderId: string, updates: Partial<Order>) => {
    await api.updateOrderStatus(orderId, { ...updates, updatedAt: new Date().toISOString() });
    await fetchData();
  };
  const cancelOrder = async (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order || ['Paid', 'Packed', 'Shipped', 'Delivered'].includes(order.status)) return;
    await updateOrderStatus(orderId, 'Cancelled');
  };

  const attachPrescriptionToOrder = async (orderId: string, payload: { fileName: string; imageUrl: string }) => {
    await api.createPrescriptionDocument({ orderId, ...payload, status: 'Pending Approval', uploadedAt: new Date().toISOString() });
    await fetchData();
    setCheckoutDraft(curr => ({ ...curr, prescriptionFileName: payload.fileName, prescriptionPreview: payload.imageUrl }));
  };

  const reviewPrescription = async (prescriptionId: string, status: 'Approved' | 'Rejected') => {
    await api.updatePrescriptionStatus(prescriptionId, status);
    await fetchData();
  };

  const recordPayment = async (orderId: string, method: Payment['method']) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    await api.createPaymentRecord({ orderId, amount: order.total, method, status: 'Pending' });
    setCheckoutDraft(defaultDraft);
    await fetchData();
  };

  return (
    <StoreContext.Provider value={{
      products, cart, customers, orders, prescriptions, payments,
      checkoutDraft, selectedOrderId, currentOrder, cartItemsDetailed,
      cartCount, cartSubtotal, cartTotal, discount, lowStockProducts,
      customerOrders, categories, loading, getProductById, getOrderById,
      getPrescriptionByOrderId, addToCart, updateCartQuantity, removeFromCart,
      clearCart, saveCheckoutDraft, refreshData: fetchData, createProduct, updateProduct, deleteProduct,
      createOrderFromCart, updateOrderStatus, updateOrder, cancelOrder, attachPrescriptionToOrder,
      reviewPrescription, recordPayment, setSelectedOrderId,
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
