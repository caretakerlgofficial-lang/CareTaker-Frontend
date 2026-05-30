'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { Package, Bus, Clock, CheckCircle2, AlertCircle, LogOut, User, QrCode, MapPin, Calendar } from 'lucide-react';

export default function StudentDashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const router = useRouter();
  const [storageBookings, setStorageBookings] = useState([]);
  const [shuttleBookings, setShuttleBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('storage');

  useEffect(() => {
    if (authLoading) return; // wait for auth to resolve
    if (!user) { router.push('/auth/login'); return; }
    if (user.role === 'admin') { router.push('/dashboard/admin'); return; }
    if (user.role === 'driver') { router.push('/dashboard/driver'); return; }
    fetchBookings();
  }, [user, authLoading]);

  const fetchBookings = async () => {
    try {
      const [s1, s2] = await Promise.all([api.get('/storage/bookings'), api.get('/shuttle/bookings')]);
      setStorageBookings(s1.data.bookings || []);
      setShuttleBookings(s2.data.bookings || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  if (authLoading || !user || user.role !== 'student') return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" /></div>;

  const statusColor = (s) => s === 'completed' ? 'bg-green-100 text-green-700' : s === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700';

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-400 to-primary-500 px-4 py-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-dark-900/20 flex items-center justify-center">
              <span className="text-xl font-bold text-dark-900">{user.full_name?.[0]}</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-dark-900">{user.full_name}</h1>
              <p className="text-sm text-dark-700">{user.registration_id} • {user.hostel || 'LPU Student'}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href="/" className="px-4 py-2 rounded-xl bg-white/30 text-dark-900 text-sm font-medium hover:bg-white/50 transition-colors">Home</Link>
            <button onClick={logout} className="px-4 py-2 rounded-xl bg-dark-900/10 text-dark-900 text-sm font-medium hover:bg-dark-900/20 transition-colors flex items-center gap-1">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-4">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Storage Bookings', value: storageBookings.length, icon: Package, color: 'from-primary-400 to-primary-500', href: '/storage' },
            { label: 'Shuttle Bookings', value: shuttleBookings.length, icon: Bus, color: 'from-blue-400 to-indigo-500', href: '/shuttle' },
            { label: 'Active', value: [...storageBookings, ...shuttleBookings].filter(b => b.payment_status === 'completed').length, icon: CheckCircle2, color: 'from-green-400 to-emerald-500' },
            { label: 'Pending', value: [...storageBookings, ...shuttleBookings].filter(b => b.payment_status === 'pending').length, icon: Clock, color: 'from-amber-400 to-orange-500' },
          ].map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 card-hover">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-3`}>
                <card.icon size={18} className="text-white" />
              </div>
              <p className="text-2xl font-bold text-dark-900">{card.value}</p>
              <p className="text-xs text-dark-500">{card.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {['storage', 'shuttle'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${tab === t ? 'bg-dark-900 text-white' : 'bg-white text-dark-600 hover:bg-gray-100'}`}>
              {t === 'storage' ? '📦 Storage' : '🚗 Shuttle'}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        <div className="space-y-4 pb-10">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 skeleton-loader rounded-2xl" />)
          ) : (tab === 'storage' ? storageBookings : shuttleBookings).length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-md">
              <AlertCircle size={40} className="text-dark-300 mx-auto mb-3" />
              <p className="text-dark-500">No {tab} bookings yet</p>
              <Link href={tab === 'storage' ? '/storage' : '/shuttle'} className="inline-block mt-4 px-6 py-2 bg-primary-500 text-dark-900 rounded-xl font-medium">Book Now</Link>
            </div>
          ) : (
            (tab === 'storage' ? storageBookings : shuttleBookings).map((booking, i) => (
              <motion.div key={booking.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {tab === 'storage' ? <Package size={16} className="text-primary-600" /> : <Bus size={16} className="text-blue-600" />}
                      <span className="font-semibold text-dark-900">{tab === 'storage' ? booking.token_number : booking.booking_id}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColor(booking.payment_status)}`}>{booking.payment_status}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-dark-500">
                      <span className="flex items-center gap-1"><MapPin size={12} />{tab === 'storage' ? booking.pickup_location : booking.destination}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} />{tab === 'storage' ? booking.pickup_date : booking.travel_date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} />{tab === 'storage' ? booking.pickup_time : booking.travel_time}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-dark-900">₹{tab === 'storage' ? booking.total_price : booking.price}</p>
                    {tab === 'storage' && booking.pickup_status && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${statusColor(booking.pickup_status)}`}>Pickup: {booking.pickup_status}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
