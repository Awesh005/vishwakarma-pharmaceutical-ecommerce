export type BottleSize = '15ml' | '30ml' | '60ml' | '120ml' | '250ml';

export type ProductCategory =
  | 'Spagiric Medicine'
  | 'Dilution Medicine'
  | 'Compound Medicine'
  | 'Patient Medicine'
  | 'Special Medicines'
  | 'Tonics & Syrups';

export interface Product {
  id: number;
  name: string;
  medicineCode: string;
  category: ProductCategory;
  bottleSize: BottleSize;
  price: number;
  description: string;
  prescriptionRequired: boolean;
  stock: number;
  image: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  password?: string;
  joinedAt: string;
}

export type OrderStatus =
  | 'Draft'
  | 'Pending Prescription'
  | 'Pending Approval'
  | 'Approved'
  | 'Rejected'
  | 'Awaiting Payment'
  | 'Paid'
  | 'Packed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export interface OrderItem {
  productId: number;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  customerId: number | null;
  items: OrderItem[];
  subtotal: number;
  discountRate: number;
  total: number;
  status: OrderStatus;
  address: string;
  createdAt: string;
  updatedAt: string;
  prescriptionId?: number | null;
  notes?: string;
}

export type PrescriptionStatus = 'Pending Approval' | 'Approved' | 'Rejected';

export interface Prescription {
  id: number;
  orderId: number;
  fileName: string;
  imageUrl: string;
  status: PrescriptionStatus;
  uploadedAt: string;
}

export type PaymentStatus = 'Pending' | 'Paid' | 'Failed';

export interface Payment {
  id: number;
  orderId: number;
  amount: number;
  method: 'UPI' | 'Card' | 'Cash' | 'Net Banking';
  status: PaymentStatus;
  paidAt?: string;
}

export interface CheckoutDraft {
  address: string;
  paymentMethod: Payment['method'];
  notes: string;
  requiresPrescription: boolean;
  prescriptionFileName?: string;
  prescriptionPreview?: string;
}
