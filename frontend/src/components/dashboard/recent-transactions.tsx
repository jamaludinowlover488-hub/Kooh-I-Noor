'use client';

import { Card } from '@/components/ui/card';

const transactions = [
  { id: 1, customer: 'PT. Maju Jaya', amount: 'Rp 2.5M', date: '2024-06-23', status: 'Paid' },
  { id: 2, customer: 'CV. Sukses Bersama', amount: 'Rp 1.8M', date: '2024-06-22', status: 'Pending' },
  { id: 3, customer: 'UD. Sejahtera', amount: 'Rp 3.2M', date: '2024-06-21', status: 'Paid' },
];

export function RecentTransactions() {
  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Transactions</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Customer</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Amount</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Date</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3 text-sm text-slate-900">{tx.customer}</td>
                <td className="px-4 py-3 text-sm font-medium text-slate-900">{tx.amount}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{tx.date}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    tx.status === 'Paid'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
