'use client';

import { Menu, LogOut, Settings } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { removeToken } from '@/lib/auth';

export function Header() {
  const router = useRouter();
  const { user } = useAuth();

  const handleLogout = () => {
    removeToken();
    router.push('/login');
  };

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
      <h2 className="text-lg font-semibold text-slate-900">Dashboard</h2>
      <div className="flex items-center gap-4">
        <button className="text-slate-600 hover:text-slate-900">
          <Settings size={20} />
        </button>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-900">{user?.fullName}</p>
          <p className="text-xs text-slate-500">{user?.role}</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-slate-600 hover:text-red-600"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
