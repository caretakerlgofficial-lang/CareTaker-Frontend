'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Package, Calendar, Clock, MapPin, Plus, Minus, Check, ArrowRight, ArrowLeft, CreditCard, Loader2, Lock, QrCode } from 'lucide-react';
import api from '@/lib/api';

const LOCATIONS = [
  'Boys Hostel 1','Boys Hostel 2','Boys Hostel 3','Boys Hostel 4','Boys Hostel 5','Boys Hostel 6',
  'Boys Studio 8','Boys Studio 9','Boys Studio 10',
  'Girls Hostel 1','Girls Hostel 2','Girls Hostel 3','Girls Hostel 4','Girls Hostel 5','Girls Hostel 6','Girls Hostel 7','Girls Hostel 8','Girls Hostel 9',
  'Apartments'
];

const BASE_ITEMS = [
  { name: 'Mattress', qty: 1 }, { name: 'Bags (any kind)', qty: 2 },
  { name: 'Pillow', qty: 1 }, { name: 'Blanket', qty: 1 }, { name: 'Bucket + Mug Pair', qty: 1 }
];

const EXTRA_ITEM_OPTIONS = ['Extra Bag','Extra Pillow','Extra Blanket','Extra Bucket','Suitcase','Carton Box','Chair','Table Fan','Other'];
const BASE = 1499, PER_ITEM = 100, PER_DAY = 50;

export default function StoragePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ pickup_date: '', pickup_time: '', pickup_location: '' });
  const [extras, setExtras] = useState([]);
  const [extraDays, setExtraDays] = useState(0);
  const [utrNumber, setUtrNumber] = useState('');

  const addExtra = (name) => {
    const existing = extras.find(e => e.name === name);
    if (existing) setExtras(extras.map(e => e.name === name ? { ...e, quantity: e.quantity + 1 } : e));
    else setExtras([...extras, { name, quantity: 1 }]);
  };

  const removeExtra = (name) => {
    const existing = extras.find(e => e.name === name);
    if (!existing) return;
    if (existing.quantity <= 1) setExtras(extras.filter(e => e.name !== name));
    else setExtras(extras.map(e => e.name === name ? { ...e, quantity: e.quantity - 1 } : e));
  };

  const totalExtraItems = extras.reduce((s, e) => s + e.quantity, 0);
  const total = BASE + totalExtraItems * PER_ITEM + extraDays * PER_DAY;

  const handlePayment = async () => {
    if (!user) { router.push('/auth/login'); return; }
    if (!utrNumber || utrNumber.trim().length < 6) {
      alert('Please enter a valid UPI transaction UTR number.');
      return;
    }
    setLoading(true);
    try {
      const { data: booking } = await api.post('/storage/book', {
        ...form, extra_items: extras, extra_days: extraDays, utr_number: utrNumber
      });

      // Confirm and redirect
      router.push(`/booking-success?token=${booking.booking.token_number}&type=storage&id=${booking.booking.id}`);
    } catch (err) {
      alert(err.response?.data?.error || 'Booking failed');
    } finally { setLoading(false); }
  };

  const canProceed = () => {
    if (step === 1) return form.pickup_location;
    if (step === 2) return form.pickup_date && form.pickup_time;
    return true;
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900">Book Storage</h1>
          <p className="text-dark-500 mt-2">Secure your belongings in 3 simple steps</p>
        </motion.div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {['Location', 'Schedule', 'Items & Pay'].map((label, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-primary-500 text-dark-900 shadow-lg shadow-primary-400/40' : 'bg-gray-200 text-gray-500'}`}>
                {step > i + 1 ? <Check size={16} /> : i + 1}
              </div>
              <span className={`text-sm hidden sm:block ${step === i + 1 ? 'font-semibold text-dark-900' : 'text-dark-400'}`}>{label}</span>
              {i < 2 && <div className={`w-12 h-0.5 ${step > i + 1 ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Location */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center"><MapPin size={20} className="text-primary-600" /></div>
                <h2 className="text-xl font-bold text-dark-900">Select Pickup Location</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {LOCATIONS.map(loc => (
                  <button key={loc} onClick={() => setForm({ ...form, pickup_location: loc })}
                    className={`p-3 rounded-xl text-sm font-medium text-left transition-all ${form.pickup_location === loc ? 'bg-primary-500 text-dark-900 shadow-md' : 'bg-gray-50 text-dark-600 hover:bg-primary-50 border border-gray-100'}`}>
                    {loc}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Date/Time */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center"><Calendar size={20} className="text-primary-600" /></div>
                <h2 className="text-xl font-bold text-dark-900">Select Date & Time</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-2 block">Pickup Date</label>
                  <input type="date" value={form.pickup_date} onChange={e => setForm({ ...form, pickup_date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none transition-all" />
                </div>
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-2 block">Pickup Time</label>
                  <select value={form.pickup_time} onChange={e => setForm({ ...form, pickup_time: e.target.value })}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none transition-all bg-white">
                    <option value="">Select time slot</option>
                    {['9:00 AM - 10:00 AM','10:00 AM - 11:00 AM','11:00 AM - 12:00 PM','12:00 PM - 1:00 PM','2:00 PM - 3:00 PM','3:00 PM - 4:00 PM','4:00 PM - 5:00 PM'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Items & Payment */}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              className="grid lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 space-y-6">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100">
                  <h2 className="text-xl font-bold text-dark-900 mb-4">Base Package</h2>
                  <div className="space-y-2">
                    {BASE_ITEMS.map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                        <span className="text-sm text-dark-700 flex items-center gap-2"><Check size={14} className="text-green-500" />{item.name}</span>
                        <span className="text-sm font-medium text-dark-500">×{item.qty}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100">
                  <h2 className="text-xl font-bold text-dark-900 mb-4">Extra Items <span className="text-sm font-normal text-dark-400">(₹{PER_ITEM}/item)</span></h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {EXTRA_ITEM_OPTIONS.map(name => {
                      const ext = extras.find(e => e.name === name);
                      return (
                        <div key={name} className={`p-3 rounded-xl border text-center transition-all ${ext ? 'border-primary-400 bg-primary-50' : 'border-gray-100 bg-gray-50'}`}>
                          <p className="text-xs font-medium text-dark-700 mb-2">{name}</p>
                          <div className="flex items-center justify-center gap-2">
                            <button onClick={() => removeExtra(name)} className="w-7 h-7 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center"><Minus size={12} /></button>
                            <span className="text-sm font-bold w-6 text-center">{ext?.quantity || 0}</span>
                            <button onClick={() => addExtra(name)} className="w-7 h-7 rounded-lg bg-primary-400 hover:bg-primary-500 flex items-center justify-center"><Plus size={12} /></button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100">
                  <h2 className="text-xl font-bold text-dark-900 mb-4">Extra Duration <span className="text-sm font-normal text-dark-400">(₹{PER_DAY}/day beyond 60 days)</span></h2>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setExtraDays(Math.max(0, extraDays - 5))} className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center"><Minus size={16} /></button>
                    <div className="text-center">
                      <span className="text-3xl font-bold text-dark-900">{60 + extraDays}</span>
                      <p className="text-xs text-dark-400">total days</p>
                    </div>
                    <button onClick={() => setExtraDays(extraDays + 5)} className="w-10 h-10 rounded-xl bg-primary-400 hover:bg-primary-500 flex items-center justify-center"><Plus size={16} /></button>
                  </div>
                </div>
              </div>

              {/* Price Summary & UPI Payment details */}
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-br from-dark-900 to-dark-800 rounded-3xl p-6 text-white sticky top-28 border border-dark-700">
                  <h3 className="text-lg font-bold mb-4">Order Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-400"><span>📍 {form.pickup_location}</span></div>
                    <div className="flex justify-between text-gray-400"><span>📅 {form.pickup_date}</span></div>
                    <div className="flex justify-between text-gray-400"><span>🕐 {form.pickup_time}</span></div>
                    <hr className="border-dark-700" />
                    <div className="flex justify-between"><span className="text-gray-400">Base Package</span><span>₹{BASE}</span></div>
                    {totalExtraItems > 0 && <div className="flex justify-between"><span className="text-gray-400">{totalExtraItems} Extra Items</span><span>₹{totalExtraItems * PER_ITEM}</span></div>}
                    {extraDays > 0 && <div className="flex justify-between"><span className="text-gray-400">{extraDays} Extra Days</span><span>₹{extraDays * PER_DAY}</span></div>}
                    <hr className="border-dark-700" />
                    <div className="flex justify-between text-xl font-bold pt-2"><span>Total</span><span className="gradient-text">₹{total}</span></div>
                  </div>

                  <hr className="border-dark-700 my-4" />

                  {/* Manual Payment QR Code */}
                  <div className="bg-dark-850/50 rounded-2xl p-4 border border-dark-700/50 text-center mb-4">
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
                    <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">Scan the QR code to transfer ₹{total} for your storage package reservation fee.</p>
                  </div>

                  {/* UTR Input */}
                  <div className="mb-4">
                    <label className="text-xs font-semibold text-gray-300 mb-1.5 block">Enter 12-Digit Transaction UTR ID</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. 314285940382" 
                      value={utrNumber}
                      onChange={e => setUtrNumber(e.target.value)}
                      className="w-full px-4 py-2.5 bg-dark-950 border border-dark-700 text-white font-mono text-xs rounded-xl outline-none focus:border-primary-500 transition-all text-center select-all"
                    />
                  </div>

                  <button onClick={handlePayment} disabled={loading || !utrNumber}
                    className="btn-shine w-full py-3.5 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.98] transition-all"
                  >
                    {loading ? <Loader2 size={20} className="animate-spin" /> : <><Check size={18} /> Book & Submit UTR</>}
                  </button>
                  <p className="text-[9px] text-gray-500 text-center mt-3 leading-relaxed">Bookings confirm pending administrator manual review.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 text-dark-700 font-medium hover:bg-gray-200 transition-colors">
              <ArrowLeft size={18} /> Back
            </button>
          ) : <div />}
          {step < 3 && (
            <button onClick={() => canProceed() && setStep(step + 1)} disabled={!canProceed()}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-500 text-dark-900 font-semibold hover:bg-primary-400 transition-colors disabled:opacity-40 shadow-lg shadow-primary-400/30">
              Next <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
