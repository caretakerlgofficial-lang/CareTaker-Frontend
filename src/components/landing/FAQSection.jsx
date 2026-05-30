'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'What items are included in the base package?', a: 'The base package (₹1499) includes 1 Mattress, 2 Bags (any kind), 1 Pillow, 1 Blanket, and 1 Bucket + Mug Pair for 60 days of storage.' },
  { q: 'How does pickup and delivery work?', a: 'After booking and payment, our team will come to your hostel/apartment at your selected time slot. During pickup, write your token number on the provided luggage sticker. When you return, show your token/QR code and we deliver everything back.' },
  { q: 'Is my luggage insured?', a: 'Yes! All stored belongings come with basic insurance coverage. Our facility is CCTV monitored 24/7 with climate-controlled units.' },
  { q: 'What if I need to store extra items?', a: 'No problem! Each extra item costs just ₹100. You can add as many extra items as you need during the booking process.' },
  { q: 'What if I need storage for more than 60 days?', a: 'You can extend your storage duration at ₹50 per extra day. Add extra days during booking or contact us later to extend.' },
  { q: 'How does the shuttle service work?', a: 'Book a shuttle to any supported railway station or airport. Select your pickup hostel, destination, date, and time. A driver will be assigned and you can track them live on the map.' },
  { q: 'What payment methods are accepted?', a: 'We accept all major payment methods through Razorpay — UPI, credit/debit cards, net banking, and popular wallets.' },
  { q: 'Can I cancel my booking?', a: 'Yes, bookings can be cancelled up to 24 hours before the scheduled pickup for a full refund. Cancellations within 24 hours may incur a small fee.' },
];

export default function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section className="py-24" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Got Questions?</span>
          <h2 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900 mt-2">FAQ</h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className={`w-full flex items-center justify-between p-5 rounded-2xl text-left transition-all ${open === i ? 'bg-primary-100 shadow-md' : 'bg-white hover:bg-primary-50 shadow-sm'}`}>
                <span className="font-medium text-dark-900 pr-4">{faq.q}</span>
                <ChevronDown size={18} className={`flex-shrink-0 transition-transform text-dark-500 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden">
                    <p className="px-5 py-4 text-sm text-dark-600 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
