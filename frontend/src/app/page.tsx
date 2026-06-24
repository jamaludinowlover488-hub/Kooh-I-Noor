'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            🚀 UMKM Central Hub
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            All-in-one business management solution for Indonesian SMEs
          </p>

          {user ? (
            <div className="flex gap-4 justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Go to Dashboard
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex gap-4 justify-center">
              <Link href="/login">
                <Button size="lg" variant="outline">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Get Started
                </Button>
              </Link>
            </div>
          )}

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="bg-slate-700/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">📊 Analytics</h3>
              <p className="text-slate-300">Real-time dashboard with key metrics</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">💳 Payments</h3>
              <p className="text-slate-300">Integrated with Midtrans for easy billing</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">📱 Mobile Ready</h3>
              <p className="text-slate-300">Works seamlessly on all devices</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
