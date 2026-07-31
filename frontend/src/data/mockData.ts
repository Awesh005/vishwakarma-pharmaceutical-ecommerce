// @ts-nocheck
import { Product } from '../types';

const productImages = ['/1.jpeg', '/2.jpeg', '/3.jpeg', '/4.jpeg', '/5.jpeg'] as const;
const getProductImage = (index: number) => productImages[index % productImages.length];

export const categories = [
  'Spagiric Medicine',
  'Dilution Medicine',
  'Compound Medicine',
  'Patient Medicine',
  'Special Medicines',
  'Tonics & Syrups'
];

export const products: Product[] = [
  { id: 1, name: 'S1', medicineCode: 'S1', category: 'Spagiric Medicine', bottleSize: '30ml', price: 300, description: 'Spagiric Medicine S1', image: getProductImage(0), stock: 100, prescriptionRequired: false },
  { id: 2, name: 'A1', medicineCode: 'A1', category: 'Spagiric Medicine', bottleSize: '30ml', price: 300, description: 'Spagiric Medicine A1', image: getProductImage(1), stock: 50, prescriptionRequired: false },
  { id: 3, name: 'Dilution 1-30', medicineCode: 'D1-30', category: 'Dilution Medicine', bottleSize: '30ml', price: 350, description: 'Dilution Medicine 1-30', image: getProductImage(2), stock: 80, prescriptionRequired: false },
  { id: 4, name: 'Dilution 60-200', medicineCode: 'D60-200', category: 'Dilution Medicine', bottleSize: '30ml', price: 400, description: 'Dilution Medicine 60-200', image: getProductImage(3), stock: 120, prescriptionRequired: false },
  { id: 5, name: 'Compound A', medicineCode: 'CA', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine A', image: getProductImage(4), stock: 40, prescriptionRequired: true },
  { id: 6, name: 'Patient A', medicineCode: 'PA', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine A', image: getProductImage(5), stock: 60, prescriptionRequired: false },
  { id: 7, name: 'Special Tonic', medicineCode: 'ST', category: 'Special Medicines', bottleSize: '30ml', price: 300, description: 'Special Medicine Tonic', image: getProductImage(6), stock: 90, prescriptionRequired: false },
  { id: 9, name: 'Happy Life Mixture', medicineCode: 'HLM', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(7), stock: 50, prescriptionRequired: false },
  { id: 10, name: 'Red Tone Drop', medicineCode: 'RTD', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(8), stock: 50, prescriptionRequired: false },
  { id: 11, name: 'Pal Life Drop', medicineCode: 'PLD', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(9), stock: 50, prescriptionRequired: false },
  { id: 12, name: 'Neuro M Mixture', medicineCode: 'NMM', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(10), stock: 50, prescriptionRequired: false },
  { id: 13, name: 'Immune Booster', medicineCode: 'IB', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(11), stock: 50, prescriptionRequired: false },
  { id: 14, name: 'Bodyguard Tonic', medicineCode: 'BT', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(12), stock: 50, prescriptionRequired: false },
  { id: 15, name: 'Electro Emergency', medicineCode: 'EE', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(13), stock: 50, prescriptionRequired: false },
  { id: 16, name: 'Fecis Drop', medicineCode: 'FD', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(14), stock: 50, prescriptionRequired: false },
  { id: 17, name: 'Mattie Cough Syrup', medicineCode: 'MCS', category: 'Patient Medicine', bottleSize: '30ml', price: 300, description: 'Patient Medicine', image: getProductImage(15), stock: 50, prescriptionRequired: false },
  { id: 18, name: 'S4', medicineCode: 'S4', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(16), stock: 50, prescriptionRequired: false },
  { id: 19, name: 'S7', medicineCode: 'S7', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(17), stock: 50, prescriptionRequired: false },
  { id: 20, name: 'S8', medicineCode: 'S8', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(18), stock: 50, prescriptionRequired: false },
  { id: 21, name: 'S9', medicineCode: 'S9', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(19), stock: 50, prescriptionRequired: false },
  { id: 22, name: 'S13', medicineCode: 'S13', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(20), stock: 50, prescriptionRequired: false },
  { id: 23, name: 'A4', medicineCode: 'A4', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(21), stock: 50, prescriptionRequired: false },
  { id: 24, name: 'A5', medicineCode: 'A5', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(22), stock: 50, prescriptionRequired: false },
  { id: 25, name: 'P5', medicineCode: 'P5', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(23), stock: 50, prescriptionRequired: false },
  { id: 26, name: 'P6', medicineCode: 'P6', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(24), stock: 50, prescriptionRequired: false },
  { id: 27, name: 'P7', medicineCode: 'P7', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(25), stock: 50, prescriptionRequired: false },
  { id: 28, name: 'P8', medicineCode: 'P8', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(26), stock: 50, prescriptionRequired: false },
  { id: 29, name: 'P9', medicineCode: 'P9', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(27), stock: 50, prescriptionRequired: false },
  { id: 30, name: 'C7', medicineCode: 'C7', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(28), stock: 50, prescriptionRequired: false },
  { id: 31, name: 'C8', medicineCode: 'C8', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(29), stock: 50, prescriptionRequired: false },
  { id: 32, name: 'C9', medicineCode: 'C9', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(30), stock: 50, prescriptionRequired: false },
  { id: 33, name: 'C11', medicineCode: 'C11', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(31), stock: 50, prescriptionRequired: false },
  { id: 34, name: 'C12', medicineCode: 'C12', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(32), stock: 50, prescriptionRequired: false },
  { id: 35, name: 'C14', medicineCode: 'C14', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(33), stock: 50, prescriptionRequired: false },
  { id: 36, name: 'C16', medicineCode: 'C16', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(34), stock: 50, prescriptionRequired: false },
  { id: 37, name: 'C18', medicineCode: 'C18', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(35), stock: 50, prescriptionRequired: false },
  { id: 38, name: 'Ven2', medicineCode: 'Ven2', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(36), stock: 50, prescriptionRequired: false },
  { id: 39, name: 'Ven3', medicineCode: 'Ven3', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(37), stock: 50, prescriptionRequired: false },
  { id: 40, name: 'Ven4', medicineCode: 'Ven4', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(38), stock: 50, prescriptionRequired: false },
  { id: 41, name: 'Ven5', medicineCode: 'Ven5', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(39), stock: 50, prescriptionRequired: false },
  { id: 42, name: 'Ven6', medicineCode: 'Ven6', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(40), stock: 50, prescriptionRequired: false },
  { id: 43, name: 'F3', medicineCode: 'F3', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(41), stock: 50, prescriptionRequired: false },
  { id: 44, name: 'Ver3', medicineCode: 'Ver3', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(42), stock: 50, prescriptionRequired: false },
  { id: 45, name: 'Linf2', medicineCode: 'Linf2', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(43), stock: 50, prescriptionRequired: false },
  { id: 46, name: 'SY', medicineCode: 'SY', category: 'Compound Medicine', bottleSize: '30ml', price: 300, description: 'Compound Medicine', image: getProductImage(44), stock: 50, prescriptionRequired: false },
];

export const users = [
  { id: 1, name: 'rohan Doe', email: 'rohan@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

export const orders = [
  { id: 1, userId: 1, items: [1, 3], total: 13, status: 'Pending Approval' },
  { id: 2, userId: 2, items: [2, 5], total: 27, status: 'Approved' },
];

export const prescriptions = [
  { id: 1, orderId: 1, imageUrl: 'https://picsum.photos/seed/prescription1/400/600' },
  { id: 2, orderId: 2, imageUrl: 'https://picsum.photos/seed/prescription2/400/600' },
];

export const payments = [
  { id: 1, orderId: 2, amount: 27, status: 'Paid' },
];

export const stock = products.map(p => ({ productId: p.id, quantity: p.stock }));
