import { products, categories } from '../data/mockData';
import { db } from './config';
import { collection, doc, setDoc, getDocs } from 'firebase/firestore';

/**
 * Script to migrate mock products to actual Firestore Database.
 */
export const seedDatabase = async () => {
  try {
    const productsRef = collection(db, 'products');
    
    // Check if we already have data
    const existing = await getDocs(productsRef);
    if (!existing.empty) {
      console.log('Database already has data. Skipping seed.');
      return false;
    }

    console.log('Starting payload upload...');
    
    for (const p of products) {
      const { id, ...dataToSave } = p;
      // We create a new doc ref manually, or force use the same number ID as string
      const customId = p.id.toString();
      
      const newRef = doc(db, 'products', customId);
      await setDoc(newRef, {
        ...dataToSave,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      console.log(`Uploaded product: ${p.name}`);
    }

    console.log('Seeding Complete! All products pushed to Firebase!');
    return true;
  } catch (error) {
    console.error('Failed to seed:', error);
    return false;
  }
};
