'use client';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  { name: 'Arjun Sharma', hostel: 'Boys Hostel 3', text: 'CareTaker saved my stuff during summer break. Everything came back in perfect condition!', rating: 5 },
  { name: 'Priya Patel', hostel: 'Girls Hostel 5', text: 'The shuttle service was a lifesaver. My driver was on time and the ride was super comfortable.', rating: 5 },
  { name: 'Rohit Kumar', hostel: 'Boys Studio 9', text: 'I was skeptical at first but the token system and QR verification gave me full confidence.', rating: 5 },
  { name: 'Neha Singh', hostel: 'Girls Hostel 2', text: 'Affordable pricing and amazing service. I recommend CareTaker to every LPU student!', rating: 4 },
  { name: 'Vikash Yadav', hostel: 'Apartments', text: 'The live tracking feature is incredible. I could see exactly where my shuttle was.', rating: 5 },
  { name: 'Ananya Gupta', hostel: 'Girls Hostel 7', text: 'Super smooth booking process. Paid, got my token, and they picked up everything on time.', rating: 5 },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-primary-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Student Love</span>
          <h2 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900 mt-2">What Students Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 shadow-md border border-primary-100/50 card-hover relative">
              <Quote size={28} className="text-primary-200 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-primary-500 fill-primary-500" />
                ))}
              </div>
              <p className="text-sm text-dark-600 mb-4 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center">
                  <span className="text-sm font-bold text-dark-900">{t.name[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark-900">{t.name}</p>
                  <p className="text-xs text-dark-500">{t.hostel}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
