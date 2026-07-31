import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from 'firebase/firestore';
import { db } from './config';
import { Product, Order, Prescription, Payment, Customer } from '../types';

// ========================
// PRODUCTS
// ========================
export const getAllProducts = async (): Promise<Product[]> => {
  const snapshot = await getDocs(collection(db, 'products'));
  return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Product));
};

export const getProductById = async (id: string): Promise<Product | null> => {
  const d = await getDoc(doc(db, 'products', id));
  return d.exists() ? { ...d.data(), id: d.id } as Product : null;
};

export const createProduct = async (product: Omit<Product, 'id'>) => {
  const newRef = doc(collection(db, 'products'));
  await setDoc(newRef, product);
  return newRef.id;
};

export const updateProduct = async (id: string, updates: Partial<Product>) => {
  await updateDoc(doc(db, 'products', id), updates);
};

export const deleteProduct = async (id: string) => {
  await deleteDoc(doc(db, 'products', id));
};

// ========================
// CUSTOMERS
// ========================
export const getAllCustomers = async (): Promise<Customer[]> => {
  const snapshot = await getDocs(collection(db, 'customers'));
  return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Customer));
};

export const getCustomerById = async (id: string): Promise<Customer | null> => {
  const d = await getDoc(doc(db, 'customers', id));
  return d.exists() ? { ...d.data(), id: d.id } as Customer : null;
};

export const updateCustomer = async (id: string, updates: Partial<Customer>) => {
  await updateDoc(doc(db, 'customers', id), updates);
};

// ========================
// ORDERS
// ========================
export const createOrder = async (order: Omit<Order, 'id'>) => {
  const newRef = doc(collection(db, 'orders'));
  await setDoc(newRef, order);
  return newRef.id;
};

export const getOrderById = async (id: string): Promise<Order | null> => {
  const d = await getDoc(doc(db, 'orders', id));
  return d.exists() ? { ...d.data(), id: d.id } as Order : null;
};

export const getCustomerOrders = async (customerId: string): Promise<Order[]> => {
  const q = query(
    collection(db, 'orders'),
    where('customerId', '==', customerId),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Order));
};

export const getAllOrders = async (): Promise<Order[]> => {
  const snapshot = await getDocs(query(collection(db, 'orders'), orderBy('createdAt', 'desc')));
  return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Order));
};

export const updateOrderStatus = async (id: string, updates: Partial<Order>) => {
  await updateDoc(doc(db, 'orders', id), updates);
};

// ========================
// PRESCRIPTIONS
// ========================
export const createPrescriptionDocument = async (prescription: Omit<Prescription, 'id'>) => {
  const newRef = doc(collection(db, 'prescriptions'));
  await setDoc(newRef, prescription);
  return newRef.id;
};

export const getPendingPrescriptions = async (): Promise<Prescription[]> => {
  const q = query(collection(db, 'prescriptions'), where('status', '==', 'Pending Approval'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Prescription));
};

export const updatePrescriptionStatus = async (id: string, status: string) => {
  await updateDoc(doc(db, 'prescriptions', id), { status });
};

// ========================
// PAYMENTS
// ========================
export const createPaymentRecord = async (payment: Omit<Payment, 'id'>) => {
  const newRef = doc(collection(db, 'payments'));
  await setDoc(newRef, payment);
  return newRef.id;
};

export const getAllPayments = async (): Promise<Payment[]> => {
  const snapshot = await getDocs(collection(db, 'payments'));
  return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Payment));
};
