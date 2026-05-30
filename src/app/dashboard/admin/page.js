'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Package, Bus, Users, IndianRupee, Search, Download, LogOut, BarChart3, Settings, ChevronDown, Eye, CreditCard, Check, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const router = useRouter();
  const [analytics, setAnalytics] = useState(null);
  const [storageBookings, setStorageBookings] = useState([]);
  const [shuttleBookings, setShuttleBookings] = useState([]);
  const [unverifiedPayments, setUnverifiedPayments] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [tab, setTab] = useState('overview');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState({});

  useEffect(() => {
    if (authLoading) return; // wait for auth to resolve
    if (!user) { router.push('/auth/login'); return; }
    if (user.role === 'student') { router.push('/dashboard/student'); return; }
    if (user.role === 'driver') { router.push('/dashboard/driver'); return; }
    if (user.role === 'admin') fetchData();
  }, [user, authLoading]);

  const fetchData = async () => {
    try {
      const [a, s, sh, p, d] = await Promise.all([
        api.get('/admin/analytics'),
        api.get('/admin/storage-bookings'),
        api.get('/admin/shuttle-bookings'),
        api.get('/admin/unverified-payments'),
        api.get('/admin/drivers')
      ]);
      setAnalytics(a.data.analytics);
      setStorageBookings(s.data.bookings || []);
      setShuttleBookings(sh.data.bookings || []);
      setUnverifiedPayments(p.data.payments || []);
      setDrivers(d.data.drivers || []);
    } catch (err) { console.error('fetchData error:', err); }
    finally { setLoading(false); }
  };

  const assignDriver = async (bookingId, driverId) => {
    setAssigning(prev => ({ ...prev, [bookingId]: true }));
    try {
      await api.put(`/admin/shuttle-booking/${bookingId}`, { driver_id: driverId || null });
      await fetchData();
    } catch (err) { alert('Failed to assign driver'); }
    finally { setAssigning(prev => ({ ...prev, [bookingId]: false })); }
  };

  const verifyPayment = async (id) => {
    try {
      await api.post(`/admin/verify-payment/${id}`);
      fetchData();
    } catch (err) { alert('Verification failed'); }
  };

  const rejectPayment = async (id) => {
    try {
      await api.post(`/admin/reject-payment/${id}`);
      fetchData();
    } catch (err) { alert('Rejection failed'); }
  };

  const updateStorageStatus = async (id, field, value) => {
    try {
      await api.put(`/admin/storage-booking/${id}`, { [field]: value });
      fetchData();
    } catch (err) { alert('Update failed'); }
  };

  const exportCSV = (data, filename) => {
    if (!data.length) return;
    const headers = Object.keys(data[0]).filter(k => k !== 'users');
    const csv = [headers.join(','), ...data.map(row => headers.map(h => JSON.stringify(row[h] ?? '')).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
  };

  if (authLoading || !user || user.role !== 'admin') return <div className="min-h-screen flex items-center justify-center bg-dark-900"><div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" /></div>;

  const stats = analytics ? [
    { label: 'Total Revenue', value: `₹${analytics.total_revenue?.toLocaleString()}`, icon: IndianRupee, color: 'from-green-400 to-emerald-500' },
    { label: 'Storage Bookings', value: analytics.total_storage_bookings, icon: Package, color: 'from-primary-400 to-primary-500' },
    { label: 'Shuttle Bookings', value: analytics.total_shuttle_bookings, icon: Bus, color: 'from-blue-400 to-indigo-500' },
    { label: 'Students', value: analytics.total_users, icon: Users, color: 'from-purple-400 to-violet-500' },
  ] : [];

  const statusOpts = ['pending', 'confirmed', 'in_progress', 'completed'];

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      {/* Top Bar */}
      <div className="border-b border-dark-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-500 flex items-center justify-center">
            <span className="font-bold text-dark-900 text-sm">C</span>
          </div>
          <div>
            <h1 className="font-bold text-lg">CareTaker Admin</h1>
            <p className="text-xs text-dark-500">Management Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-dark-500">{user.full_name}</span>
          <button onClick={logout} className="p-2 rounded-lg hover:bg-dark-700 transition-colors"><LogOut size={18} className="text-dark-500" /></button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-56 border-r border-dark-700 min-h-[calc(100vh-65px)] p-4 hidden lg:block">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'storage', label: 'Storage', icon: Package },
            { id: 'shuttle', label: 'Shuttle', icon: Bus },
            { id: 'payments', label: 'Verify Payments', icon: CreditCard, badge: unverifiedPayments.length },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map(item => (
            <button key={item.id} onClick={() => setTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium mb-1 transition-all ${tab === item.id ? 'bg-primary-500/10 text-primary-400 font-semibold' : 'text-dark-500 hover:text-white hover:bg-dark-700'}`}>
              <span className="flex items-center gap-3">
                <item.icon size={18} /> {item.label}
              </span>
              {item.badge > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-primary-500 text-dark-900 font-bold animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-auto">
          {/* Mobile Tabs */}
          <div className="flex gap-2 mb-6 lg:hidden overflow-x-auto pb-2">
            {['overview', 'storage', 'shuttle', 'payments'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-all ${tab === t ? 'bg-primary-500 text-dark-900 font-semibold' : 'bg-dark-700 text-dark-400'}`}>
                {t === 'payments' ? 'Verify Payments' : t.charAt(0).toUpperCase() + t.slice(1)}
                {t === 'payments' && unverifiedPayments.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-red-500 text-white font-bold animate-pulse">
                    {unverifiedPayments.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {tab === 'overview' && (
            <div>
              <h2 className="text-xl font-bold mb-6">Dashboard Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {loading ? Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 skeleton-loader rounded-2xl !bg-dark-700" />) :
                  stats.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-dark-800 rounded-2xl p-5 border border-dark-700">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
                        <s.icon size={18} className="text-white" />
                      </div>
                      <p className="text-2xl font-bold">{s.value}</p>
                      <p className="text-xs text-dark-500">{s.label}</p>
                    </motion.div>
                  ))
                }
              </div>
              {analytics && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-dark-800 rounded-2xl p-5 border border-dark-700">
                    <h3 className="font-semibold mb-3">Revenue Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm"><span className="text-dark-400">Storage Revenue</span><span className="text-green-400">₹{analytics.total_storage_revenue?.toLocaleString()}</span></div>
                      <div className="flex justify-between text-sm"><span className="text-dark-400">Shuttle Revenue</span><span className="text-blue-400">₹{analytics.total_shuttle_revenue?.toLocaleString()}</span></div>
                      <hr className="border-dark-700" />
                      <div className="flex justify-between font-bold"><span>Total</span><span className="text-primary-400">₹{analytics.total_revenue?.toLocaleString()}</span></div>
                    </div>
                  </div>
                  <div className="bg-dark-800 rounded-2xl p-5 border border-dark-700">
                    <h3 className="font-semibold mb-3">Pending Actions</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm"><span className="text-dark-400">Pending Storage</span><span className="text-amber-400">{analytics.pending_storage}</span></div>
                      <div className="flex justify-between text-sm"><span className="text-dark-400">Pending Shuttle</span><span className="text-amber-400">{analytics.pending_shuttle}</span></div>
                      <div className="flex justify-between text-sm"><span className="text-dark-400">Active Drivers</span><span className="text-green-400">{analytics.total_drivers}</span></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Storage Tab */}
          {tab === 'storage' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Storage Bookings</h2>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-500" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search token, reg ID..."
                      className="pl-9 pr-4 py-2 rounded-xl bg-dark-800 border border-dark-700 text-sm focus:border-primary-500 outline-none w-60" />
                  </div>
                  <button onClick={() => exportCSV(storageBookings, 'storage_bookings.csv')}
                    className="px-4 py-2 rounded-xl bg-dark-800 border border-dark-700 text-sm hover:bg-dark-700 flex items-center gap-1">
                    <Download size={14} /> CSV
                  </button>
                </div>
              </div>
              <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-dark-700">
                        <th className="px-4 py-3 text-left text-dark-400 font-medium">Token</th>
                        <th className="px-4 py-3 text-left text-dark-400 font-medium">Student</th>
                        <th className="px-4 py-3 text-left text-dark-400 font-medium">Location</th>
                        <th className="px-4 py-3 text-left text-dark-400 font-medium">Date</th>
                        <th className="px-4 py-3 text-left text-dark-400 font-medium">Amount</th>
                        <th className="px-4 py-3 text-left text-dark-400 font-medium">Payment</th>
                        <th className="px-4 py-3 text-left text-dark-400 font-medium">Pickup</th>
                        <th className="px-4 py-3 text-left text-dark-400 font-medium">Storage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {storageBookings.filter(b => !search || b.token_number?.toLowerCase().includes(search.toLowerCase()) || b.users?.registration_id?.toLowerCase().includes(search.toLowerCase())).map(b => (
                        <tr key={b.id} className="border-b border-dark-700/50 hover:bg-dark-700/30">
                          <td className="px-4 py-3 font-mono text-primary-400 text-xs">{b.token_number}</td>
                          <td className="px-4 py-3"><p className="font-medium">{b.users?.full_name}</p><p className="text-xs text-dark-500">{b.users?.registration_id}</p></td>
                          <td className="px-4 py-3 text-dark-400">{b.pickup_location}</td>
                          <td className="px-4 py-3 text-dark-400">{b.pickup_date}</td>
                          <td className="px-4 py-3 font-medium">₹{b.total_price}</td>
                          <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${b.payment_status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'}`}>{b.payment_status}</span></td>
                          <td className="px-4 py-3">
                            <select value={b.pickup_status} onChange={e => updateStorageStatus(b.id, 'pickup_status', e.target.value)}
                              className="bg-dark-700 border border-dark-600 rounded-lg px-2 py-1 text-xs outline-none">
                              {statusOpts.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <select value={b.storage_status} onChange={e => updateStorageStatus(b.id, 'storage_status', e.target.value)}
                              className="bg-dark-700 border border-dark-600 rounded-lg px-2 py-1 text-xs outline-none">
                              {statusOpts.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {storageBookings.length === 0 && <p className="text-center text-dark-500 py-12">No storage bookings yet</p>}
                </div>
              </div>
            </div>
          )}

          {/* Shuttle Tab */}
          {tab === 'shuttle' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold">Shuttle Bookings</h2>
                  <p className="text-xs text-dark-500 mt-1">Assign drivers to pending rides from the dropdown below.</p>
                </div>
                <button onClick={() => exportCSV(shuttleBookings, 'shuttle_bookings.csv')}
                  className="px-4 py-2 rounded-xl bg-dark-800 border border-dark-700 text-sm hover:bg-dark-700 flex items-center gap-1">
                  <Download size={14} /> CSV
                </button>
              </div>
              <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-dark-700">
                    <th className="px-4 py-3 text-left text-dark-400 font-medium">Booking ID</th>
                    <th className="px-4 py-3 text-left text-dark-400 font-medium">Student</th>
                    <th className="px-4 py-3 text-left text-dark-400 font-medium">Route</th>
                    <th className="px-4 py-3 text-left text-dark-400 font-medium">Date / Time</th>
                    <th className="px-4 py-3 text-left text-dark-400 font-medium">Amount</th>
                    <th className="px-4 py-3 text-left text-dark-400 font-medium">Payment</th>
                    <th className="px-4 py-3 text-left text-dark-400 font-medium">Ride Status</th>
                    <th className="px-4 py-3 text-left text-dark-400 font-medium">Assign Driver</th>
                  </tr></thead>
                  <tbody>
                    {shuttleBookings.map(b => (
                      <tr key={b.id} className="border-b border-dark-700/50 hover:bg-dark-700/30">
                        <td className="px-4 py-3 font-mono text-blue-400 text-xs">{b.booking_id}</td>
                        <td className="px-4 py-3">
                          <p className="font-medium">{b.users?.full_name}</p>
                          <p className="text-xs text-dark-500">{b.users?.phone}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-dark-300 text-xs">{b.pickup_location}</p>
                          <p className="text-primary-400 text-xs font-medium">→ {b.destination}</p>
                        </td>
                        <td className="px-4 py-3 text-dark-400 text-xs">
                          <p>{b.travel_date}</p>
                          <p className="text-dark-500">{b.travel_time}</p>
                        </td>
                        <td className="px-4 py-3 font-medium">₹{b.price}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                            b.payment_status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
                          }`}>{b.payment_status}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                            b.ride_status === 'completed' ? 'bg-green-500/20 text-green-400' :
                            b.ride_status === 'in_transit' ? 'bg-blue-500/20 text-blue-400' :
                            b.ride_status === 'picking_up' ? 'bg-indigo-500/20 text-indigo-400' :
                            b.ride_status === 'accepted' ? 'bg-purple-500/20 text-purple-400' :
                            'bg-amber-500/20 text-amber-400'
                          }`}>{b.ride_status}</span>
                        </td>
                        <td className="px-4 py-3">
                          {drivers.length === 0 ? (
                            <span className="text-dark-500 text-xs italic">No drivers registered</span>
                          ) : (
                            <div className="flex items-center gap-2">
                              <select
                                value={b.driver_id || ''}
                                onChange={e => assignDriver(b.id, e.target.value)}
                                disabled={assigning[b.id]}
                                className="bg-dark-700 border border-dark-600 rounded-lg px-2 py-1.5 text-xs outline-none focus:border-primary-500 disabled:opacity-50 min-w-[140px]"
                              >
                                <option value="">— Unassigned —</option>
                                {drivers.map(d => (
                                  <option key={d.id} value={d.id}>{d.full_name}</option>
                                ))}
                              </select>
                              {assigning[b.id] && <div className="w-3 h-3 border border-primary-500 border-t-transparent rounded-full animate-spin" />}
                            </div>
                          )}
                          {b.driver && !assigning[b.id] && (
                            <p className="text-[10px] text-green-400 mt-1">✓ {b.driver.full_name}</p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {shuttleBookings.length === 0 && <p className="text-center text-dark-500 py-12">No shuttle bookings yet</p>}
              </div>
            </div>
          )}

          {/* Payments Verification Tab */}
          {tab === 'payments' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold">Manual Payment Review</h2>
                  <p className="text-xs text-dark-500 mt-1">Review UTR / Transaction IDs submitted during student bookings.</p>
                </div>
                <span className="px-3 py-1 bg-primary-500/10 text-primary-400 text-xs font-semibold rounded-full animate-pulse">
                  {unverifiedPayments.length} Pending Approval
                </span>
              </div>
              <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-dark-700 bg-dark-850/50">
                        <th className="px-6 py-4 text-left text-dark-400 font-medium">Student Info</th>
                        <th className="px-6 py-4 text-left text-dark-400 font-medium">Service Type</th>
                        <th className="px-6 py-4 text-left text-dark-400 font-medium">Amount</th>
                        <th className="px-6 py-4 text-left text-dark-400 font-medium">UTR / Transaction ID</th>
                        <th className="px-6 py-4 text-left text-dark-400 font-medium">Submitted</th>
                        <th className="px-6 py-4 text-center text-dark-400 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {unverifiedPayments.map((p) => (
                        <tr key={p.id} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-all">
                          <td className="px-6 py-4">
                            <p className="font-semibold text-white">{p.users?.full_name}</p>
                            <p className="text-xs text-dark-500 font-mono mt-0.5">{p.users?.registration_id || 'N/A'}</p>
                            <p className="text-xs text-dark-400 mt-0.5">{p.users?.email}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${p.booking_type === 'storage' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'}`}>
                              {p.booking_type === 'storage' ? '📦 Storage' : '🚗 Shuttle'}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-bold text-white text-sm">₹{p.amount}</td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1.5 rounded-lg bg-dark-900 border border-dark-700 font-mono text-primary-400 text-xs font-semibold select-all">
                              {p.utr_number}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-dark-400 text-xs">{new Date(p.created_at).toLocaleString()}</td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => verifyPayment(p.id)}
                                className="px-4 py-2 rounded-xl bg-green-500 hover:bg-green-600 text-dark-900 text-xs font-bold shadow-md shadow-green-500/20 active:scale-95 transition-all"
                              >
                                Verify
                              </button>
                              <button
                                onClick={() => rejectPayment(p.id)}
                                className="px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 text-xs font-semibold active:scale-95 transition-all"
                              >
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {unverifiedPayments.length === 0 && (
                    <div className="text-center py-16">
                      <div className="w-12 h-12 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center mx-auto mb-3">
                        <Check size={20} />
                      </div>
                      <p className="font-semibold text-white">All Payments Clear</p>
                      <p className="text-xs text-dark-500 mt-1">No unverified manual bookings pending review.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div>
              <h2 className="text-xl font-bold mb-6">Settings</h2>
              <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700 max-w-lg">
                <h3 className="font-semibold mb-4">Pricing Configuration</h3>
                <p className="text-sm text-dark-500">Pricing is managed via environment variables. Update your .env file and restart the server to change pricing.</p>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between p-3 bg-dark-700 rounded-xl"><span className="text-dark-400">Base Storage Price</span><span>₹{process.env.NEXT_PUBLIC_STORAGE_BASE_PRICE || '999'}</span></div>
                  <div className="flex justify-between p-3 bg-dark-700 rounded-xl"><span className="text-dark-400">Extra Item Price</span><span>₹100/item</span></div>
                  <div className="flex justify-between p-3 bg-dark-700 rounded-xl"><span className="text-dark-400">Extra Day Price</span><span>₹50/day</span></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
