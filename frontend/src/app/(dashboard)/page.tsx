'use client';

import { useAuth } from '@/hooks/useAuth';
import { DashboardStats } from '@/components/dashboard/stats';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function DashboardPage() {
  const { user, business } = useAuth();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Welcome, {user?.fullName}! 👋
        </h1>
        <p className="text-slate-600">{business?.businessName}</p>
      </div>

      <DashboardStats />
      <RecentTransactions />
    </div>
  );
}
