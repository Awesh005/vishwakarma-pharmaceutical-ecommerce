/**
 * Central API client — replaces firebase/firestore.ts
 * All requests go to /api/* which Vite proxies to Express on port 4000
 */
import { Product, Customer, Order, OrderStatus, Prescription, Payment } from '../types';
import { getToken } from './auth';

const API_BASE = '/api';

const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

const handleRes = async <T>(res: Response): Promise<T> => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data as T;
};

// ── PRODUCTS ──────────────────────────────────────────────────────────────────
export const getAllProducts = (): Promise<Product[]> =>
  fetch(`${API_BASE}/products`).then(r => handleRes<Product[]>(r));

export const getProductById = (id: string): Promise<Product | null> =>
  fetch(`${API_BASE}/products/${id}`).then(r => r.ok ? r.json() : null);

export const createProduct = (product: Omit<Product, 'id'>): Promise<string> =>
  fetch(`${API_BASE}/products`, {
    method: 'POST', headers: authHeaders(), body: JSON.stringify(product),
  }).then(r => handleRes<Product>(r)).then(p => p.id);

export const updateProduct = (id: string, updates: Partial<Product>): Promise<void> =>
  fetch(`${API_BASE}/products/${id}`, {
    method: 'PUT', headers: authHeaders(), body: JSON.stringify(updates),
  }).then(r => handleRes<Product>(r)).then(() => undefined);

export const deleteProduct = (id: string): Promise<void> =>
  fetch(`${API_BASE}/products/${id}`, {
    method: 'DELETE', headers: authHeaders(),
  }).then(r => handleRes<void>(r));

// ── CUSTOMERS ─────────────────────────────────────────────────────────────────
export const getAllCustomers = (): Promise<Customer[]> =>
  fetch(`${API_BASE}/customers`, { headers: authHeaders() }).then(r => handleRes<Customer[]>(r));

// ── ORDERS ────────────────────────────────────────────────────────────────────
export const createOrder = (order: Omit<Order, 'id'>): Promise<string> =>
  fetch(`${API_BASE}/orders`, {
    method: 'POST', headers: authHeaders(), body: JSON.stringify(order),
  }).then(r => handleRes<Order>(r)).then(o => o.id);

export const getOrderById = (id: string): Promise<Order | null> =>
  fetch(`${API_BASE}/orders/${id}`, { headers: authHeaders() }).then(r => r.ok ? r.json() : null);

export const getCustomerOrders = (): Promise<Order[]> =>
  fetch(`${API_BASE}/orders`, { headers: authHeaders() }).then(r => handleRes<Order[]>(r));

export const getAllOrders = (): Promise<Order[]> =>
  fetch(`${API_BASE}/orders`, { headers: authHeaders() }).then(r => handleRes<Order[]>(r));

export const updateOrderStatus = (id: string, updates: Partial<Order>): Promise<void> =>
  fetch(`${API_BASE}/orders/${id}`, {
    method: 'PATCH', headers: authHeaders(), body: JSON.stringify(updates),
  }).then(r => handleRes<Order>(r)).then(() => undefined);

// ── PRESCRIPTIONS ─────────────────────────────────────────────────────────────
export const createPrescriptionDocument = (prescription: Omit<Prescription, 'id'>): Promise<string> =>
  fetch(`${API_BASE}/prescriptions`, {
    method: 'POST', headers: authHeaders(), body: JSON.stringify(prescription),
  }).then(r => handleRes<Prescription>(r)).then(p => p.id);

export const getPendingPrescriptions = (): Promise<Prescription[]> =>
  fetch(`${API_BASE}/prescriptions`, { headers: authHeaders() }).then(r => handleRes<Prescription[]>(r));

export const updatePrescriptionStatus = (id: string, status: 'Approved' | 'Rejected'): Promise<void> =>
  fetch(`${API_BASE}/prescriptions/${id}/review`, {
    method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ status }),
  }).then(r => handleRes<void>(r));

// ── PAYMENTS ──────────────────────────────────────────────────────────────────
export const createPaymentRecord = (payment: Omit<Payment, 'id'>): Promise<string> =>
  fetch(`${API_BASE}/payments`, {
    method: 'POST', headers: authHeaders(), body: JSON.stringify(payment),
  }).then(r => handleRes<Payment>(r)).then(p => p.id);

export const getAllPayments = (): Promise<Payment[]> =>
  fetch(`${API_BASE}/payments`, { headers: authHeaders() }).then(r => handleRes<Payment[]>(r));
