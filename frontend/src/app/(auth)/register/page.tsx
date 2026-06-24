'use client';

import { RegisterForm } from '@/components/auth/register-form';

export default function RegisterPage() {
  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Create Your Account</h1>
        <p className="text-slate-300">Start managing your business today</p>
      </div>
      <RegisterForm />
    </div>
  );
}
