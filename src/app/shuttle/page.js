'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Bus, MapPin, Calendar, Clock, Users, CreditCard, Loader2, Train, Plane, Lock, QrCode, Check } from 'lucide-react';
import api from '@/lib/api';

const DESTINATIONS = [
  { name: 'Jalandhar Junction', price: 299, icon: Train, type: 'railway' },
  { name: 'Jalandhar Cantt', price: 299, icon: Train, type: 'railway' },
  { name: 'Amritsar Railway Station', price: 499, icon: Train, type: 'railway' },
  { name: 'Chandigarh Railway Station', price: 599, icon: Train, type: 'railway' },
  { name: 'Amritsar Airport', price: 699, icon: Plane, type: 'airport' },
  { name: 'Chandigarh Airport', price: 799, icon: Plane, type: 'airport' },
  { name: 'New Delhi Railway Station', price: 1499, icon: Train, type: 'railway' },
  { name: 'New Delhi Airport', price: 1599, icon: Plane, type: 'airport' },
];

const LOCATIONS = [
  'Boys Hostel 1','Boys Hostel 2','Boys Hostel 3','Boys Hostel 4','Boys Hostel 5','Boys Hostel 6',
  'Boys Studio 8','Boys Studio 9','Boys Studio 10',
  'Girls Hostel 1','Girls Hostel 2','Girls Hostel 3','Girls Hostel 4','Girls Hostel 5',
  'Girls Hostel 6','Girls Hostel 7','Girls Hostel 8','Girls Hostel 9','Apartments'
];

export default function ShuttlePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ pickup_location: '', destination: '', travel_date: '', travel_time: '', passengers: 1 });
  const [utrNumber, setUtrNumber] = useState('');

  const selectedDest = DESTINATIONS.find(d => d.name === form.destination);
  const total = selectedDest ? selectedDest.price * form.passengers : 0;

  const handleBooking = async () => {
    if (!user) { router.push('/auth/login'); return; }
    if (!utrNumber || utrNumber.trim().length < 6) {
      alert('Please enter a valid UPI transaction UTR number.');
      return;
    }
    setLoading(true);
    try {
      const { data: booking } = await api.post('/shuttle/book', {
        ...form, utr_number: utrNumber
      });
      // Confirm and redirect
      router.push(`/booking-success?type=shuttle&id=${booking.booking.id}`);
    } catch (err) { alert(err.response?.data?.error || 'Booking failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900">Book Shuttle</h1>
          <p className="text-dark-500 mt-2">Reliable rides to railway stations & airports</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Destination Selection */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100">
              <h2 className="text-xl font-bold text-dark-900 mb-4 flex items-center gap-2"><MapPin size={20} className="text-primary-600" /> Select Destination</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {DESTINATIONS.map(dest => (
                  <button key={dest.name} onClick={() => setForm({ ...form, destination: dest.name })}
                    className={`p-4 rounded-2xl text-left transition-all flex items-center gap-3 ${form.destination === dest.name ? 'bg-primary-500 shadow-md border-primary-400' : 'bg-gray-50 hover:bg-primary-50 border border-gray-100'}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${form.destination === dest.name ? 'bg-dark-900/20' : 'bg-primary-100'}`}>
                      <dest.icon size={18} className={form.destination === dest.name ? 'text-dark-900' : 'text-primary-600'} />
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${form.destination === dest.name ? 'text-dark-900' : 'text-dark-700'}`}>{dest.name}</p>
                      <p className={`text-xs ${form.destination === dest.name ? 'text-dark-700' : 'text-dark-400'}`}>₹{dest.price}/person</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Booking Details */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100">
              <h2 className="text-xl font-bold text-dark-900 mb-4">Travel Details</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-2 block">Pickup Location</label>
                  <select value={form.pickup_location} onChange={e => setForm({ ...form, pickup_location: e.target.value })}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none bg-white">
                    <option value="">Select hostel</option>
                    {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-2 block">Travel Date</label>
                  <input type="date" value={form.travel_date} onChange={e => setForm({ ...form, travel_date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-2 block">Travel Time</label>
                  <input type="time" value={form.travel_time} onChange={e => setForm({ ...form, travel_time: e.target.value })}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-2 block">Passengers</label>
                  <select value={form.passengers} onChange={e => setForm({ ...form, passengers: Number(e.target.value) })}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none bg-white">
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Passenger' : 'Passengers'}</option>)}
                  </select>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-gradient-to-br from-dark-900 to-dark-800 rounded-3xl p-6 text-white sticky top-28 border border-dark-700">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Bus size={20} /> Ride Summary</h3>
              {form.destination ? (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-400"><span>To</span><span className="text-white font-medium">{form.destination}</span></div>
                  {form.pickup_location && <div className="flex justify-between text-gray-400"><span>From</span><span className="text-white">{form.pickup_location}</span></div>}
                  {form.travel_date && <div className="flex justify-between text-gray-400"><span>Date</span><span className="text-white">{form.travel_date}</span></div>}
                  {form.travel_time && <div className="flex justify-between text-gray-400"><span>Time</span><span className="text-white">{form.travel_time}</span></div>}
                  <div className="flex justify-between text-gray-400"><span>Passengers</span><span className="text-white">{form.passengers}</span></div>
                  <hr className="border-dark-700" />
                  <div className="flex justify-between"><span className="text-gray-400">Per person</span><span>₹{selectedDest?.price}</span></div>
                  <div className="flex justify-between text-xl font-bold pt-2"><span>Total</span><span className="gradient-text">₹{total}</span></div>

                  <hr className="border-dark-700 my-4" />

                  {/* Manual Payment QR Code */}
                  <div className="bg-dark-850/50 rounded-2xl p-4 border border-dark-700/50 text-center">
                    <div className="w-32 h-32 mx-auto bg-white rounded-xl shadow-md border border-dark-600 p-1 flex items-center justify-center overflow-hidden mb-2">
                      <img 
                        src="/payment_qr.jpeg" 
                        alt="Payment QR Code" 
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.style.display = 'none';
                          e.target.parentNode.innerHTML = `<div class="flex flex-col items-center justify-center text-dark-400 h-full"><svg class="w-8 h-8 text-primary-500 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><rect x="7" y="7" width="3" height="3"></rect><rect x="14" y="7" width="3" height="3"></rect><rect x="7" y="14" width="3" height="3"></rect><rect x="14" y="14" width="3" height="3"></rect></svg><span class="text-[9px]">payment_qr.jpeg</span></div>`;
                        }}
                      />
                    </div>
                    <p className="text-xs font-bold text-gray-200 flex items-center justify-center gap-1.5"><QrCode size={14} className="text-primary-400 animate-pulse" /> UPI Scan & Pay</p>
                    <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">Scan the QR code to transfer ₹{total} for your shuttle ride.</p>
                  </div>

                  {/* UTR Input */}
                  <div className="mt-4 mb-2">
                    <label className="text-xs font-semibold text-gray-300 mb-1.5 block">Enter 12-Digit Transaction UTR ID</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. 314285940382" 
                      value={utrNumber}
                      onChange={e => setUtrNumber(e.target.value)}
                      className="w-full px-4 py-2 bg-dark-950 border border-dark-700 text-white font-mono text-xs rounded-xl outline-none focus:border-primary-500 transition-all text-center select-all"
                    />
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm text-center py-8">Select a destination to see pricing</p>
              )}
              <button onClick={handleBooking} disabled={loading || !form.destination || !form.pickup_location || !form.travel_date || !form.travel_time || !utrNumber}
                className="btn-shine mt-4 w-full py-3.5 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-40 active:scale-[0.98] transition-all">
                {loading ? <Loader2 size={20} className="animate-spin" /> : <><Check size={18} /> Book & Submit UTR</>}
              </button>
              <p className="text-[9px] text-gray-500 text-center mt-3 leading-relaxed">Bookings confirm pending administrator manual review.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
