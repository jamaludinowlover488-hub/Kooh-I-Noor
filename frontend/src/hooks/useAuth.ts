'use client';

import { useState, useEffect } from 'react';
import { getUser, getBusiness, getToken, User, Business } from '@/lib/auth';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [business, setBusiness] = useState<Business | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (token) {
      setUser(getUser());
      setBusiness(getBusiness());
    }
    setIsLoading(false);
  }, []);

  return { user, business, isLoading, isAuthenticated: !!user };
}
