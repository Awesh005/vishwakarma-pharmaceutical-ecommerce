import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { orders as initialOrders, payments as initialPayments, prescriptions as initialPrescriptions, products as initialProducts, users as initialUsers } from '../data/mockData';
import { CartItem, CheckoutDraft, Customer, Order, OrderStatus, Payment, Prescription, Product } from '../types';

const STORAGE_KEY = 'vishwakarma-pharma-store';

const nowIso = () => new Date().toISOString();

const createDefaultCustomer = (user: { name?: string; email?: string } | null): Customer | null => {
  if (!user?.email) return null;

  return {
    id: 1,
    name: user.name || 'Guest Customer',
    email: user.email,
    address: '',
    password: 'demo123',
    joinedAt: nowIso(),
  };
};

const defaultDraft: CheckoutDraft = {
  address: '',
  paymentMethod: 'UPI',
  notes: '',
  requiresPrescription: false,
};

const seedProducts: Product[] = initialProducts;
const seedCustomers: Customer[] = initialUsers.map((user: any, index: number) => ({
  id: user.id ?? index + 1,
  name: user.name,
  email: user.email,
  address: 'Bishrampur, Palamau, Jharkhand',
  password: 'demo123',
  joinedAt: nowIso(),
}));
const seedOrders: Order[] = initialOrders.map((order: any) => ({
  id: order.id,
  orderNumber: `VPC-${String(order.id).padStart(4, '0')}`,
  customerId: order.userId ?? null,
  items: (order.items || []).map((itemId: number) => ({
    productId: itemId,
    quantity: 1,
    unitPrice: seedProducts.find((product) => product.id === itemId)?.price ?? 0,
  })),
  subtotal: order.total,
  discountRate: 0,
  total: order.total,
  status: order.status,
  address: 'Bishrampur, Palamau, Jharkhand',
  createdAt: nowIso(),
  updatedAt: nowIso(),
}));
const seedPrescriptions: Prescription[] = initialPrescriptions.map((prescription: any) => ({
  id: prescription.id,
  orderId: prescription.orderId,
  fileName: `prescription-${prescription.id}.jpg`,
  imageUrl: prescription.imageUrl,
  status: 'Pending Approval',
  uploadedAt: nowIso(),
}));
const seedPayments: Payment[] = initialPayments.map((payment: any) => ({
  id: payment.id,
  orderId: payment.orderId,
  amount: payment.amount,
  method: 'UPI',
  status: payment.status,
  paidAt: payment.status === 'Paid' ? nowIso() : undefined,
}));

type StoreContextValue = {
  products: Product[];
  cart: CartItem[];
  user: Customer | null;
  customers: Customer[];
  orders: Order[];
  prescriptions: Prescription[];
  payments: Payment[];
  checkoutDraft: CheckoutDraft;
  selectedOrderId: number | null;
  currentOrder: Order | null;
  cartItemsDetailed: Array<{ product: Product; quantity: number; lineTotal: number }>;
  cartCount: number;
  cartSubtotal: number;
  cartTotal: number;
  discount: number;
  lowStockProducts: Product[];
  customerOrders: Order[];
  getProductById: (id: number) => Product | undefined;
  getOrderById: (id: number) => Order | undefined;
  getPrescriptionByOrderId: (orderId: number) => Prescription | undefined;
  addToCart: (productId: number, quantity?: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  saveCheckoutDraft: (draft: Partial<CheckoutDraft>) => void;
  login: (payload: { email: string; name?: string; phone?: string }) => void;
  signup: (payload: { name: string; email: string; phone?: string }) => void;
  logout: () => void;
  updateProfile: (payload: { name: string; phone?: string; address?: string }) => void;
  updatePassword: (nextPassword: string) => void;
  createProduct: (payload: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, payload: Omit<Product, 'id'>) => void;
  deleteProduct: (id: number) => void;
  createOrderFromCart: () => Order | null;
  updateOrderStatus: (orderId: number, status: OrderStatus) => void;
  cancelOrder: (orderId: number) => void;
  attachPrescriptionToOrder: (orderId: number, payload: { fileName: string; imageUrl: string }) => void;
  reviewPrescription: (prescriptionId: number, status: 'Approved' | 'Rejected') => void;
  recordPayment: (orderId: number, method: Payment['method']) => void;
  setSelectedOrderId: (orderId: number | null) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export const getDiscount = (total: number) => {
  if (total > 100000) return 0.5;
  if (total >= 51000) return 0.45;
  if (total >= 31000) return 0.4;
  if (total >= 16000) return 0.35;
  if (total >= 6000) return 0.3;
  if (total >= 2000) return 0.2;
  return 0;
};

const loadState = () => {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  const persisted = loadState();

  const [products, setProducts] = useState<Product[]>(persisted?.products ?? seedProducts);
  const [cart, setCart] = useState<CartItem[]>(persisted?.cart ?? []);
  const [user, setUser] = useState<Customer | null>(persisted?.user ?? null);
  const [customers, setCustomers] = useState<Customer[]>(persisted?.customers ?? seedCustomers);
  const [orders, setOrders] = useState<Order[]>(persisted?.orders ?? seedOrders);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(persisted?.prescriptions ?? seedPrescriptions);
  const [payments, setPayments] = useState<Payment[]>(persisted?.payments ?? seedPayments);
  const [checkoutDraft, setCheckoutDraft] = useState<CheckoutDraft>(persisted?.checkoutDraft ?? defaultDraft);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(persisted?.selectedOrderId ?? null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ products, cart, user, customers, orders, prescriptions, payments, checkoutDraft, selectedOrderId }),
    );
  }, [products, cart, user, customers, orders, prescriptions, payments, checkoutDraft, selectedOrderId]);

  const cartItemsDetailed = useMemo(
    () =>
      cart
        .map((item) => {
          const product = products.find((candidate) => candidate.id === item.productId);
          if (!product) return null;
          return {
            product,
            quantity: item.quantity,
            lineTotal: product.price * item.quantity,
          };
        })
        .filter(Boolean) as Array<{ product: Product; quantity: number; lineTotal: number }>,
    [cart, products],
  );

  const cartSubtotal = cartItemsDetailed.reduce((sum, item) => sum + item.lineTotal, 0);
  const discount = getDiscount(cartSubtotal);
  const cartTotal = Math.round(cartSubtotal * (1 - discount));
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockProducts = products.filter((product) => product.stock <= 20);
  const currentOrder = orders.find((order) => order.id === selectedOrderId) ?? null;
  const customerOrders = user ? orders.filter((order) => order.customerId === user.id) : [];

  const getProductById = (id: number) => products.find((product) => product.id === id);
  const getOrderById = (id: number) => orders.find((order) => order.id === id);
  const getPrescriptionByOrderId = (orderId: number) =>
    prescriptions.find((prescription) => prescription.orderId === orderId);

  const addToCart = (productId: number, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...current, { productId, quantity }];
    });
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item.productId !== productId));
      return;
    }

    setCart((current) =>
      current.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
    );
  };

  const removeFromCart = (productId: number) => {
    setCart((current) => current.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const saveCheckoutDraft = (draft: Partial<CheckoutDraft>) => {
    setCheckoutDraft((current) => ({ ...current, ...draft }));
  };

  const upsertCustomer = (payload: { name?: string; email: string; phone?: string }) => {
    const existing = customers.find((customer) => customer.email === payload.email);
    if (existing) {
      const updated: Customer = { ...existing, ...payload };
      setCustomers((current) => current.map((customer) => (customer.id === existing.id ? updated : customer)));
      setUser(updated);
      return updated;
    }

    const created: Customer = {
      id: Date.now(),
      name: payload.name || payload.email.split('@')[0],
      email: payload.email,
      phone: payload.phone,
      address: '',
      password: 'demo123',
      joinedAt: nowIso(),
    };
    setCustomers((current) => [created, ...current]);
    setUser(created);
    return created;
  };

  const login = (payload: { email: string; name?: string; phone?: string }) => {
    upsertCustomer(payload);
  };

  const signup = (payload: { name: string; email: string; phone?: string }) => {
    upsertCustomer(payload);
  };

  const logout = () => setUser(null);

  const updateProfile = (payload: { name: string; phone?: string; address?: string }) => {
    if (!user) return;
    const updated: Customer = { ...user, ...payload };
    setUser(updated);
    setCustomers((current) => current.map((customer) => (customer.id === user.id ? updated : customer)));
  };

  const updatePassword = (nextPassword: string) => {
    if (!user) return;
    const updated: Customer = { ...user, password: nextPassword };
    setUser(updated);
    setCustomers((current) => current.map((customer) => (customer.id === user.id ? updated : customer)));
  };

  const createProduct = (payload: Omit<Product, 'id'>) => {
    setProducts((current) => [{ id: Date.now(), ...payload }, ...current]);
  };

  const updateProduct = (id: number, payload: Omit<Product, 'id'>) => {
    setProducts((current) => current.map((product) => (product.id === id ? { id, ...payload } : product)));
  };

  const deleteProduct = (id: number) => {
    setProducts((current) => current.filter((product) => product.id !== id));
    setCart((current) => current.filter((item) => item.productId !== id));
  };

  const createOrderFromCart = () => {
    if (!cartItemsDetailed.length) return null;

    const activeCustomer = user ?? createDefaultCustomer(user);
    if (activeCustomer && !customers.some((customer) => customer.id === activeCustomer.id)) {
      setCustomers((current) => [activeCustomer, ...current]);
      setUser(activeCustomer);
    }

    const requiresPrescription = cartItemsDetailed.some((item) => item.product.prescriptionRequired);
    const nextStatus: OrderStatus = requiresPrescription ? 'Pending Prescription' : 'Awaiting Payment';

    const createdAt = nowIso();
    const nextOrder: Order = {
      id: Date.now(),
      orderNumber: `VPC-${String(Math.floor(Math.random() * 100000)).padStart(5, '0')}`,
      customerId: activeCustomer?.id ?? null,
      items: cartItemsDetailed.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
        unitPrice: item.product.price,
      })),
      subtotal: cartSubtotal,
      discountRate: discount,
      total: cartTotal,
      status: nextStatus,
      address: checkoutDraft.address,
      createdAt,
      updatedAt: createdAt,
      notes: checkoutDraft.notes,
      prescriptionId: null,
    };

    setOrders((current) => [nextOrder, ...current]);
    setProducts((current) =>
      current.map((product) => {
        const item = cartItemsDetailed.find((entry) => entry.product.id === product.id);
        if (!item) return product;
        return { ...product, stock: Math.max(0, product.stock - item.quantity) };
      }),
    );
    setSelectedOrderId(nextOrder.id);
    return nextOrder;
  };

  const updateOrderStatus = (orderId: number, status: OrderStatus) => {
    setOrders((current) =>
      current.map((order) => (order.id === orderId ? { ...order, status, updatedAt: nowIso() } : order)),
    );
  };

  const cancelOrder = (orderId: number) => {
    const order = orders.find((item) => item.id === orderId);
    if (!order) return;
    if (['Paid', 'Packed', 'Shipped', 'Delivered'].includes(order.status)) return;
    updateOrderStatus(orderId, 'Cancelled');
  };

  const attachPrescriptionToOrder = (orderId: number, payload: { fileName: string; imageUrl: string }) => {
    const prescription: Prescription = {
      id: Date.now(),
      orderId,
      fileName: payload.fileName,
      imageUrl: payload.imageUrl,
      status: 'Pending Approval',
      uploadedAt: nowIso(),
    };

    setPrescriptions((current) => {
      const filtered = current.filter((item) => item.orderId !== orderId);
      return [prescription, ...filtered];
    });
    setOrders((current) =>
      current.map((order) =>
        order.id === orderId ? { ...order, prescriptionId: prescription.id, status: 'Pending Approval', updatedAt: nowIso() } : order,
      ),
    );
    setCheckoutDraft((current) => ({
      ...current,
      prescriptionFileName: payload.fileName,
      prescriptionPreview: payload.imageUrl,
    }));
  };

  const reviewPrescription = (prescriptionId: number, status: 'Approved' | 'Rejected') => {
    const prescription = prescriptions.find((item) => item.id === prescriptionId);
    if (!prescription) return;

    setPrescriptions((current) =>
      current.map((item) => (item.id === prescriptionId ? { ...item, status } : item)),
    );
    updateOrderStatus(prescription.orderId, status === 'Approved' ? 'Approved' : 'Cancelled');
  };

  const recordPayment = (orderId: number, method: Payment['method']) => {
    const order = orders.find((item) => item.id === orderId);
    if (!order) return;
    if (order.status !== 'Approved' && order.status !== 'Awaiting Payment') return;

    const payment: Payment = {
      id: Date.now(),
      orderId,
      amount: order.total,
      method,
      status: 'Paid',
      paidAt: nowIso(),
    };

    setPayments((current) => [payment, ...current]);
    updateOrderStatus(orderId, 'Paid');
    setCart([]);
    setCheckoutDraft(defaultDraft);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        user,
        customers,
        orders,
        prescriptions,
        payments,
        checkoutDraft,
        selectedOrderId,
        currentOrder,
        cartItemsDetailed,
        cartCount,
        cartSubtotal,
        cartTotal,
        discount,
        lowStockProducts,
        customerOrders,
        getProductById,
        getOrderById,
        getPrescriptionByOrderId,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        saveCheckoutDraft,
        login,
        signup,
        logout,
        updateProfile,
        updatePassword,
        createProduct,
        updateProduct,
        deleteProduct,
        createOrderFromCart,
        updateOrderStatus,
        cancelOrder,
        attachPrescriptionToOrder,
        reviewPrescription,
        recordPayment,
        setSelectedOrderId,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
};
