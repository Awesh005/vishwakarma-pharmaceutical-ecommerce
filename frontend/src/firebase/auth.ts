import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './config';
import { Customer } from '../types';

const DEMO_USERS_KEY = 'vpc-demo-users-v1';
const DEMO_SESSION_KEY = 'vpc-demo-session-v1';
export const DEMO_AUTH_EVENT = 'vpc:demo-auth-changed';

type StoredDemoUser = Customer & { password: string };

const hasWindow = () => typeof window !== 'undefined';

export const isFirebaseAuthConfigured = () => {
  return Boolean(
    import.meta.env.VITE_FIREBASE_API_KEY &&
      import.meta.env.VITE_FIREBASE_AUTH_DOMAIN &&
      import.meta.env.VITE_FIREBASE_PROJECT_ID,
  );
};

const emitDemoAuthChange = () => {
  if (!hasWindow()) return;
  window.dispatchEvent(new Event(DEMO_AUTH_EVENT));
};

const getDemoUsers = (): StoredDemoUser[] => {
  if (!hasWindow()) return [];
  const raw = window.localStorage.getItem(DEMO_USERS_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as StoredDemoUser[];
  } catch {
    return [];
  }
};

const saveDemoUsers = (users: StoredDemoUser[]) => {
  if (!hasWindow()) return;
  window.localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
};

const saveDemoSession = (user: Customer | null) => {
  if (!hasWindow()) return;

  if (!user) {
    window.localStorage.removeItem(DEMO_SESSION_KEY);
  } else {
    window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user));
  }

  emitDemoAuthChange();
};

const sanitizeDemoUser = (user: StoredDemoUser): Customer => {
  const { password: _, ...safeUser } = user;
  return safeUser;
};

const createDemoUser = (email: string, password: string, name: string, phone = ''): Customer => {
  const users = getDemoUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find((candidate) => candidate.email.toLowerCase() === normalizedEmail);
  if (existingUser) {
    throw new Error('Email already registered. Please login.');
  }

  const newUser: StoredDemoUser = {
    id: `demo-${Date.now().toString(36)}`,
    name,
    email: normalizedEmail,
    phone,
    address: '',
    role: 'customer',
    joinedAt: new Date().toISOString(),
    password,
  };

  users.push(newUser);
  saveDemoUsers(users);

  const safeUser = sanitizeDemoUser(newUser);
  saveDemoSession(safeUser);
  return safeUser;
};

const loginWithDemoUser = (email: string, password: string): Customer => {
  const users = getDemoUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find((candidate) => candidate.email.toLowerCase() === normalizedEmail);
  if (!existingUser) {
    throw new Error('No local account found. Please sign up first.');
  }

  if (existingUser.password !== password) {
    throw new Error('Invalid email or password.');
  }

  const safeUser = sanitizeDemoUser(existingUser);
  saveDemoSession(safeUser);
  return safeUser;
};

const isNetworkAuthError = (error: any) => {
  const code = String(error?.code || '').toLowerCase();
  const message = String(error?.message || '').toLowerCase();

  return (
    code === 'auth/network-request-failed' ||
    message.includes('err_connection_reset') ||
    message.includes('network request failed') ||
    message.includes('failed to fetch')
  );
};

const mapAuthErrorMessage = (error: any) => {
  const code = String(error?.code || '').toLowerCase();

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'Email already registered. Please login.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password is too weak. Use at least 6 characters.';
    case 'auth/network-request-failed':
      return 'Network issue detected. Please check internet and try again.';
    default:
      return String(error?.message || 'Authentication failed. Please try again.');
  }
};

export const getDemoSessionUser = (): Customer | null => {
  if (!hasWindow()) return null;
  const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as Customer;
  } catch {
    return null;
  }
};

export const clearDemoSession = () => {
  saveDemoSession(null);
};

export const registerUser = async (email: string, password: string, name: string, phone: string = '') => {
  if (!isFirebaseAuthConfigured()) {
    return createDemoUser(email, password, name, phone);
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const { user } = userCredential;

    const newCustomer: Customer = {
      id: user.uid,
      name,
      email,
      phone,
      address: '',
      role: 'customer',
      joinedAt: new Date().toISOString(),
    };

    // Save to Firestore
    await setDoc(doc(db, 'customers', user.uid), newCustomer);

    return newCustomer;
  } catch (error: any) {
    if (isNetworkAuthError(error)) {
      return createDemoUser(email, password, name, phone);
    }
    throw new Error(mapAuthErrorMessage(error));
  }
};

export const loginUser = async (email: string, password: string) => {
  if (!isFirebaseAuthConfigured()) {
    return loginWithDemoUser(email, password);
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const { user } = userCredential;

    const userDoc = await getDoc(doc(db, 'customers', user.uid));
    if (userDoc.exists()) {
      return userDoc.data() as Customer;
    } else {
      return {
        id: user.uid,
        name: user.displayName || user.email?.split('@')[0] || 'User',
        email: user.email || email,
        role: 'customer',
        joinedAt: new Date().toISOString(),
      };
    }
  } catch (error: any) {
    if (isNetworkAuthError(error)) {
      try {
        return loginWithDemoUser(email, password);
      } catch {
        throw new Error('Network issue detected. Internet not available and no local account found. Please sign up first or retry online.');
      }
    }

    throw new Error(mapAuthErrorMessage(error));
  }
};

export const logoutUser = async () => {
  try {
    if (isFirebaseAuthConfigured()) {
      await signOut(auth);
    }
  } catch (error: any) {
    if (!isNetworkAuthError(error)) {
      throw new Error(mapAuthErrorMessage(error));
    }
  } finally {
    clearDemoSession();
  }
};
