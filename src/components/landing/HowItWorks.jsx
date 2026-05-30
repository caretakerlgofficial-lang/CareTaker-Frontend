'use client';
import { motion } from 'framer-motion';
import { ClipboardList, Truck, Warehouse, PackageCheck } from 'lucide-react';

const steps = [
  { icon: ClipboardList, title: 'Book Online', desc: 'Select your pickup slot, location, and items in under 2 minutes.', color: 'linear-gradient(135deg, #f0c835, #f0a500)' },
  { icon: Truck, title: 'We Pick Up', desc: 'Our team arrives at your hostel for a hassle-free doorstep pickup.', color: 'linear-gradient(135deg, #60a5fa, #6366f1)' },
  { icon: Warehouse, title: 'Secure Storage', desc: 'Your belongings are stored in our climate-controlled, CCTV-monitored facility.', color: 'linear-gradient(135deg, #34d399, #10b981)' },
  { icon: PackageCheck, title: 'Get It Back', desc: 'When you return, show your token and we deliver everything back safely.', color: 'linear-gradient(135deg, #ff8c42, #ef4444)' },
];

export default function HowItWorks() {
  return (
    <section style={{ padding: '6rem 0', position: 'relative' }} id="how-it-works">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(255,251,234,0.5), transparent)' }} />
      <div className="container-xl" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#d48806', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Simple Process</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, fontFamily: "'Outfit', sans-serif", color: '#0a0a0a', marginTop: '0.5rem' }}>How It Works</h2>
          <p style={{ color: '#3a3a3a', marginTop: '1rem', maxWidth: '32rem', marginLeft: 'auto', marginRight: 'auto' }}>Four simple steps to secure your belongings while you enjoy your vacation.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -6 }}
              className="card-hover"
              style={{ position: 'relative', backgroundColor: 'white', borderRadius: '1.5rem', padding: '2rem', boxShadow: '0 10px 30px rgba(243,215,92,0.1)', border: '1px solid rgba(255,243,196,0.5)' }}>
              <div style={{ position: 'absolute', top: '-0.75rem', left: '-0.75rem', width: '2rem', height: '2rem', borderRadius: '50%', backgroundColor: '#0a0a0a', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 700 }}>{i + 1}</div>
              <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '1rem', background: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <step.icon size={24} color="white" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0a0a0a', marginBottom: '0.5rem', fontFamily: "'Outfit', sans-serif" }}>{step.title}</h3>
              <p style={{ fontSize: '0.875rem', color: '#3a3a3a', lineHeight: 1.6 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
