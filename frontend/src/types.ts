export type BottleSize = '15ml' | '30ml' | '60ml' | '120ml' | '250ml';

export type ProductCategory =
  | 'Spagiric Medicine'
  | 'Dilution Medicine'
  | 'Compound Medicine'
  | 'Patient Medicine'
  | 'Special Medicines'
  | 'Tonics & Syrups';

export interface Product {
  id: string;
  name: string;
  medicineCode: string;
  category: ProductCategory;
  bottleSize: BottleSize;
  price: number;
  description: string;
  prescriptionRequired: boolean;
  stock: number;
  image: string;
  gallery?: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: 'customer' | 'admin';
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
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string | null;
  items: OrderItem[];
  subtotal: number;
  discountRate: number;
  total: number;
  status: OrderStatus;
  address: string;
  createdAt: string;
  updatedAt: string;
  prescriptionId?: string | null;
  notes?: string;
  trackingNumber?: string;
  courierName?: string;
  shippedAt?: string;
  deliveredAt?: string;
  estimatedDelivery?: string;
}

export type PrescriptionStatus = 'Pending Approval' | 'Approved' | 'Rejected';

export interface Prescription {
  id: string;
  orderId: string;
  fileName: string;
  imageUrl: string;
  status: PrescriptionStatus;
  uploadedAt: string;
}

export type PaymentStatus = 'Pending' | 'Paid' | 'Failed';

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  method: 'UPI' | 'Card' | 'Cash' | 'Net Banking';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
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
