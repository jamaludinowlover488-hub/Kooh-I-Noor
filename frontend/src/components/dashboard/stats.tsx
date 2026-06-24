'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { Card } from '@/components/ui/card';

const data = [
  { name: 'Jan', revenue: 400, expenses: 240 },
  { name: 'Feb', revenue: 300, expenses: 139 },
  { name: 'Mar', revenue: 200, expenses: 980 },
  { name: 'Apr', revenue: 278, expenses: 390 },
  { name: 'May', revenue: 189, expenses: 480 },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-8">
      <Card className="p-6">
        <h3 className="text-slate-600 text-sm font-medium mb-2">Total Revenue</h3>
        <p className="text-3xl font-bold text-slate-900">Rp 15.3M</p>
        <p className="text-green-600 text-sm mt-2">+12% from last month</p>
      </Card>
      <Card className="p-6">
        <h3 className="text-slate-600 text-sm font-medium mb-2">Total Expenses</h3>
        <p className="text-3xl font-bold text-slate-900">Rp 8.2M</p>
        <p className="text-green-600 text-sm mt-2">-8% from last month</p>
      </Card>
      <Card className="p-6">
        <h3 className="text-slate-600 text-sm font-medium mb-2">Total Orders</h3>
        <p className="text-3xl font-bold text-slate-900">243</p>
        <p className="text-green-600 text-sm mt-2">+5% from last month</p>
      </Card>
      <Card className="p-6">
        <h3 className="text-slate-600 text-sm font-medium mb-2">Active Customers</h3>
        <p className="text-3xl font-bold text-slate-900">127</p>
        <p className="text-green-600 text-sm mt-2">+3% from last month</p>
      </Card>
    </div>
  );
}
