'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Shield, Truck, Tag, QrCode, ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ paddingTop: '5rem' }}>
      {/* Background */}
      <div className="absolute inset-0 animated-gradient opacity-30" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-orange/20 rounded-full blur-3xl" />
      
      {/* Floating shapes */}
      <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-32 right-[15%] w-16 h-16 rounded-2xl bg-primary-300/40 rotate-12 hidden lg:block" />
      <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-40 left-[10%] w-12 h-12 rounded-full bg-accent-orange/30 hidden lg:block" />
      <motion.div animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }} transition={{ duration: 7, repeat: Infinity, delay: 2 }} className="absolute top-60 left-[20%] w-8 h-8 rounded-lg bg-primary-500/30 hidden lg:block" />

      <div className="container-xl relative z-10">
        <div className="text-center" style={{ maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border text-sm font-medium" 
              style={{ padding: '0.5rem 1rem', backgroundColor: '#fff3c4', borderColor: '#fce588', color: '#b06d0b', marginBottom: '1.5rem', display: 'inline-flex' }}>
              <Sparkles size={14} /> Trusted by 2000+ LPU Students
            </span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-extrabold leading-tight"
            style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: '#0a0a0a', marginBottom: '1.5rem' }}>
            Ultimate Solution for{' '}
            <span className="gradient-text">Your Precious</span>{' '}
            Luggage
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            style={{ fontSize: '1.125rem', color: '#2a2a2a', maxWidth: '40rem', marginLeft: 'auto', marginRight: 'auto', marginBottom: '2.5rem', lineHeight: '1.75' }}>
            Going home for vacations? Don&apos;t worry about your belongings. We store, care, and deliver — 
            so you can travel stress-free.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '4rem' }}>
            <Link href="/storage"
              className="btn-shine group"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem', background: 'linear-gradient(to right, #f0c835, #f0a500)', color: '#0a0a0a', borderRadius: '1rem', fontSize: '1.125rem', fontWeight: 600, boxShadow: '0 10px 30px rgba(240, 165, 0, 0.3)', textDecoration: 'none' }}>
              Book Storage <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/shuttle"
              className="group"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem', backgroundColor: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(8px)', border: '2px solid #f3d75c', color: '#141414', borderRadius: '1rem', fontSize: '1.125rem', fontWeight: 600, textDecoration: 'none' }}>
              Book Shuttle <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto' }}>
            {[
              { icon: Shield, label: 'Secure Handling', color: 'linear-gradient(135deg, #4ade80, #10b981)' },
              { icon: QrCode, label: 'Token-Based System', color: 'linear-gradient(135deg, #f0c835, #f0a500)' },
              { icon: Truck, label: 'Pickup & Drop', color: 'linear-gradient(135deg, #60a5fa, #6366f1)' },
              { icon: Tag, label: 'Affordable Plans', color: 'linear-gradient(135deg, #ff8c42, #ef4444)' },
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ y: -4 }} className="glass card-hover"
                style={{ borderRadius: '1rem', padding: '1rem', textAlign: 'center', cursor: 'default' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', background: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem' }}>
                  <item.icon size={20} className="text-white" />
                </div>
                <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#1e1e1e' }}>{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        @media (min-width: 768px) {
          .hero-trust-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
