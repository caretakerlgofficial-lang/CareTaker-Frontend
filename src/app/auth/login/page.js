'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock, Loader2, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const data = await login(form.email, form.password);
      const role = data.user.role;
      router.push(role === 'admin' ? '/dashboard/admin' : role === 'driver' ? '/dashboard/driver' : '/dashboard/student');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4">
      <div className="absolute inset-0 animated-gradient opacity-20" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-primary-100 relative z-10">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-dark-900 font-[family-name:var(--font-family-heading)]">C</span>
          </div>
          <h1 className="text-2xl font-bold text-dark-900 font-[family-name:var(--font-family-heading)]">Welcome Back</h1>
          <p className="text-dark-500 text-sm mt-1">Login to your CareTaker account</p>
        </div>

        {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-dark-700 mb-1.5 block">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-dark-700 mb-1.5 block">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input type={showPw ? 'text' : 'password'} required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none" placeholder="••••••••" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400">
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="btn-shine w-full py-3.5 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary-400/30 disabled:opacity-50">
            {loading ? <Loader2 size={20} className="animate-spin" /> : 'Login'}
          </button>
        </form>
        <p className="text-center text-sm text-dark-500 mt-6">
          Don&apos;t have an account? <Link href="/auth/register" className="text-primary-600 font-semibold hover:underline">Sign Up</Link>
        </p>
      </motion.div>
    </div>
  );
}
