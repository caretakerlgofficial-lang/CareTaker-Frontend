'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate send
    await new Promise(r => setTimeout(r, 1500));
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900">Contact Us</h1>
          <p className="text-dark-500 mt-2">We&apos;d love to hear from you. Reach out anytime!</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: Phone, label: 'Phone', value: '+91 12345 67890', href: 'tel:+911234567890' },
              { icon: Mail, label: 'Email', value: 'support@caretaker.in', href: 'mailto:support@caretaker.in' },
              { icon: MapPin, label: 'Address', value: 'Lovely Professional University, Phagwara, Punjab - 144411' },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-5 bg-white rounded-2xl shadow-md border border-primary-100/50">
                <div className="w-11 h-11 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <c.icon size={20} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark-900">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="text-sm text-primary-600 hover:underline">{c.value}</a>
                  ) : (
                    <p className="text-sm text-dark-500">{c.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Chatbot Placeholder */}
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare size={18} className="text-primary-700" />
                <p className="font-semibold text-dark-900 text-sm">AI Support (Coming Soon)</p>
              </div>
              <p className="text-xs text-dark-600">Our AI chatbot will be available 24/7 to answer your queries instantly.</p>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-3">
            {sent ? (
              <div className="bg-green-50 rounded-3xl p-12 text-center border border-green-200">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Send size={28} className="text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-2">Message Sent!</h3>
                <p className="text-dark-500 text-sm">We&apos;ll get back to you within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-4 px-6 py-2 bg-primary-500 text-dark-900 rounded-xl text-sm font-medium">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-dark-700 mb-1.5 block">Name</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-dark-700 mb-1.5 block">Email</label>
                    <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none" placeholder="you@example.com" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-1.5 block">Subject</label>
                  <input required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-1.5 block">Message</label>
                  <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none resize-none" placeholder="Tell us more..." />
                </div>
                <button type="submit" disabled={loading}
                  className="btn-shine w-full py-3.5 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary-400/30 disabled:opacity-50">
                  {loading ? <Loader2 size={20} className="animate-spin" /> : <><Send size={18} /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
