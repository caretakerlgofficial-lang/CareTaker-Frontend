'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Lock, Phone, Hash, Building, Loader2, Eye, EyeOff, AlertCircle } from 'lucide-react';

const HOSTELS = [
  'Boys Hostel 1','Boys Hostel 2','Boys Hostel 3','Boys Hostel 4','Boys Hostel 5','Boys Hostel 6',
  'Boys Studio 8','Boys Studio 9','Boys Studio 10',
  'Girls Hostel 1','Girls Hostel 2','Girls Hostel 3','Girls Hostel 4','Girls Hostel 5',
  'Girls Hostel 6','Girls Hostel 7','Girls Hostel 8','Girls Hostel 9','Apartments'
];

export default function RegisterPage() {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', registration_id: '', password: '', hostel: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError('Please enter a valid 10-digit Indian phone number.');
      return;
    }
    setLoading(true); setError('');
    try {
      await register(form);
      router.push('/dashboard/student');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally { setLoading(false); }
  };

  const fields = [
    { name: 'full_name', label: 'Full Name', icon: User, type: 'text', placeholder: 'John Doe' },
    { name: 'email', label: 'Email', icon: Mail, type: 'email', placeholder: 'you@example.com' },
    { name: 'phone', label: 'Phone', icon: Phone, type: 'tel', placeholder: '9876543210' },
    { name: 'registration_id', label: 'Registration ID', icon: Hash, type: 'text', placeholder: '12345678' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden bg-gray-50">
      <div className="absolute inset-0 animated-gradient opacity-20" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-primary-100 relative z-10"
      >
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center mx-auto mb-4 shadow-inner">
            <span className="text-2xl font-bold text-dark-900 font-[family-name:var(--font-family-heading)]">C</span>
          </div>
          <h1 className="text-2xl font-bold text-dark-900 font-[family-name:var(--font-family-heading)]">Create Account</h1>
          <p className="text-dark-500 text-sm mt-1">Join CareTaker — simple & smart hostel companion!</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 flex items-center gap-2"
          >
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map(f => (
            <div key={f.name}>
              <label className="text-sm font-medium text-dark-700 mb-1 block">{f.label}</label>
              <div className="relative">
                <f.icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                <input 
                  type={f.type} 
                  required 
                  value={form[f.name]} 
                  onChange={e => setForm({ ...form, [f.name]: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none text-sm transition-all" 
                  placeholder={f.placeholder} 
                />
              </div>
            </div>
          ))}

          <div>
            <label className="text-sm font-medium text-dark-700 mb-1 block">Hostel / Apartment</label>
            <div className="relative">
              <Building size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <select 
                value={form.hostel} 
                onChange={e => setForm({ ...form, hostel: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none text-sm bg-white transition-all appearance-none"
              >
                <option value="">Select (optional)</option>
                {HOSTELS.map(h => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-dark-700 mb-1 block">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input 
                type={showPw ? 'text' : 'password'} 
                required 
                minLength={6} 
                value={form.password} 
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full pl-11 pr-12 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none text-sm transition-all" 
                placeholder="Min 6 characters" 
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-700 transition-colors">
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary-400/30 hover:shadow-primary-400/50 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 mt-2"
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-dark-500 mt-6">
          Already have an account? <Link href="/auth/login" className="text-primary-600 font-semibold hover:underline">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
