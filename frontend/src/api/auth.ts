/**
 * API client for authentication — replaces firebase/auth.ts
 */
import { Customer } from '../types';

const API_BASE = '/api';
const TOKEN_KEY = 'vpc-token-v1';
const USER_KEY = 'vpc-user-v1';

// ── Token helpers ─────────────────────────────────────────────────────────────
export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);

export const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token);

export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// ── Auth API ──────────────────────────────────────────────────────────────────
export const registerUser = async (
  email: string,
  password: string,
  name: string,
  phone = ''
): Promise<Customer> => {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name, phone }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Signup failed');
  setToken(data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data.user as Customer;
};

export const loginUser = async (email: string, password: string): Promise<Customer> => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');
  setToken(data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data.user as Customer;
};

export const logoutUser = async (): Promise<void> => {
  clearToken();
};

export const fetchCurrentUser = async (): Promise<Customer | null> => {
  const token = getToken();
  if (!token) return null;
  try {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) { clearToken(); return null; }
    return (await res.json()) as Customer;
  } catch {
    return null;
  }
};

export const updateProfile = async (data: Partial<Customer>): Promise<Customer> => {
  const res = await fetch(`${API_BASE}/auth/me`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(data),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Update failed');
  return body as Customer;
};

// Kept for backward-compat — not needed with JWT
export const getDemoSessionUser = (): Customer | null => {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as Customer) : null;
};
export const clearDemoSession = clearToken;
export const isFirebaseAuthConfigured = () => false;
export const DEMO_AUTH_EVENT = 'vpc:auth-changed';
