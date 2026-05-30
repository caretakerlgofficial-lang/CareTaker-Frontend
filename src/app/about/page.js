'use client';
import { motion } from 'framer-motion';
import { Shield, Heart, Users, Target, Sparkles, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Our Story</span>
          <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900 mt-2">About CareTaker</h1>
          <p className="text-dark-500 mt-4 max-w-2xl mx-auto leading-relaxed">
            Born from a real problem faced by thousands of LPU students every summer — CareTaker is the modern solution 
            to luggage storage and campus transportation.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl p-10 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-60 h-60 bg-primary-300/30 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <Target size={32} className="text-primary-600 mb-4" />
            <h2 className="text-2xl font-bold text-dark-900 font-[family-name:var(--font-family-heading)] mb-4">Our Mission</h2>
            <p className="text-dark-700 leading-relaxed">
              Every summer, LPU students face the same challenge — where to safely store their belongings when going home. 
              Existing cloakroom systems are overcrowded, poorly managed, and often unsafe. We built CareTaker to solve this 
              with technology, transparency, and care. Our mission is to make every student&apos;s vacation stress-free.
            </p>
          </div>
        </motion.div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            { icon: Shield, title: 'Security First', desc: 'CCTV surveillance, locked units, and verified staff ensure your belongings are always safe.' },
            { icon: Heart, title: 'Student-Centric', desc: 'Built by students, for students. We understand your needs and budget constraints.' },
            { icon: Users, title: 'Community Trust', desc: 'Trusted by 2000+ LPU students across all hostels and apartments.' },
            { icon: Sparkles, title: 'Innovation', desc: 'QR-based verification, real-time tracking, and digital receipts — we use tech that works.' },
            { icon: Award, title: 'Reliability', desc: 'On-time pickups, careful handling, and guaranteed returns. We keep our promises.' },
            { icon: Target, title: 'Affordability', desc: 'Premium service at student-friendly prices. No hidden charges, ever.' },
          ].map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6 shadow-md border border-primary-100/50 card-hover">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mb-4">
                <v.icon size={22} className="text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-dark-900 mb-2">{v.title}</h3>
              <p className="text-sm text-dark-500">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-dark-900 rounded-3xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '2000+', label: 'Students Served' },
            { value: '5000+', label: 'Items Stored' },
            { value: '500+', label: 'Shuttle Rides' },
            { value: '4.9/5', label: 'Average Rating' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <p className="text-3xl font-bold gradient-text">{s.value}</p>
              <p className="text-sm text-dark-500 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
