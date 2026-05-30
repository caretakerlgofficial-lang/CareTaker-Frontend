'use client';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock } from 'lucide-react';

export default function TrackingSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Real-Time Updates</span>
            <h2 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900 mt-2 mb-6">Live Tracking</h2>
            <p className="text-dark-500 mb-8 leading-relaxed">Track your shuttle rider in real-time on an interactive map. Know exactly when they&apos;ll arrive with live ETA updates.</p>
            <div className="space-y-4">
              {[
                { icon: MapPin, title: 'Live Driver Location', desc: 'See your driver moving on the map in real-time' },
                { icon: Navigation, title: 'Route Visualization', desc: 'View the complete route from pickup to destination' },
                { icon: Clock, title: 'ETA Updates', desc: 'Get accurate estimated arrival time that updates live' },
              ].map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                  className="flex gap-4 p-4 rounded-2xl hover:bg-primary-50 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <f.icon size={20} className="text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark-900">{f.title}</h4>
                    <p className="text-sm text-dark-500">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative">
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl p-8 aspect-square flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-4 bg-white/60 rounded-2xl backdrop-blur-sm border border-white/80" />
              {/* Simulated map */}
              <div className="relative z-10 text-center">
                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-xl shadow-primary-400/40">
                  <Navigation size={28} className="text-white" />
                </motion.div>
                <p className="text-lg font-semibold text-dark-900">Live Map View</p>
                <p className="text-sm text-dark-500 mt-1">Available when you book a shuttle</p>
                {/* Animated ping dots */}
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-12 left-12 w-3 h-3 rounded-full bg-green-500" />
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
                  className="absolute bottom-20 right-16 w-3 h-3 rounded-full bg-primary-500" />
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 1.4 }}
                  className="absolute top-24 right-10 w-3 h-3 rounded-full bg-accent-orange" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
