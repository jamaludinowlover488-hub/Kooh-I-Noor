'use client';

import Cookies from 'js-cookie';

const TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USER_KEY = 'user';
const BUSINESS_KEY = 'business';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

export interface Business {
  id: string;
  businessName: string;
  currency: string;
}

export function setToken(token: string) {
  Cookies.set(TOKEN_KEY, token, { expires: 1 });
}

export function getToken(): string | undefined {
  return Cookies.get(TOKEN_KEY);
}

export function removeToken() {
  Cookies.remove(TOKEN_KEY);
  Cookies.remove(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(BUSINESS_KEY);
}

export function setUser(user: User) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser(): User | null {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
}

export function setBusiness(business: Business) {
  localStorage.setItem(BUSINESS_KEY, JSON.stringify(business));
}

export function getBusiness(): Business | null {
  const business = localStorage.getItem(BUSINESS_KEY);
  return business ? JSON.parse(business) : null;
}

export function createAuthContext() {
  return {
    getUser,
    getBusiness,
    isAuthenticated: !!getToken(),
  };
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};
