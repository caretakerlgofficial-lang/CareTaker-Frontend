'use client';
import { motion } from 'framer-motion';
import { Shield, Camera, Lock, Fingerprint, CloudLightning, BadgeCheck } from 'lucide-react';

const features = [
  { icon: Camera, title: '24/7 CCTV', desc: 'Round-the-clock surveillance in our storage facility.' },
  { icon: Lock, title: 'Locked Units', desc: 'Individual locked compartments for every booking.' },
  { icon: Fingerprint, title: 'Token Verification', desc: 'Unique token + QR code for every pickup and delivery.' },
  { icon: CloudLightning, title: 'Climate Control', desc: 'Temperature-regulated environment to prevent damage.' },
  { icon: BadgeCheck, title: 'Insured Items', desc: 'Basic insurance coverage for all stored belongings.' },
  { icon: Shield, title: 'Staff Verified', desc: 'All handling staff are background-verified and trained.' },
];

export default function SecuritySection() {
  return (
    <section style={{ padding: '6rem 0', background: 'linear-gradient(to bottom, #0a0a0a, #141414)', position: 'relative', overflow: 'hidden' }} id="security">
      <div style={{ position: 'absolute', top: 0, left: '50%', width: '600px', height: '600px', backgroundColor: 'rgba(240,165,0,0.05)', borderRadius: '50%', filter: 'blur(100px)', transform: 'translate(-50%, -50%)' }} />
      <div className="container-xl" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#f0c835', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Trust Matters</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, fontFamily: "'Outfit', sans-serif", color: 'white', marginTop: '0.5rem' }}>Security First</h2>
          <p style={{ color: '#9ca3af', marginTop: '1rem', maxWidth: '32rem', marginLeft: 'auto', marginRight: 'auto' }}>We treat your belongings like our own. Here&apos;s how we keep them safe.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }}
              className="glass-dark card-hover"
              style={{ borderRadius: '1rem', padding: '1.5rem', cursor: 'default' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', backgroundColor: 'rgba(240,165,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <f.icon size={22} color="#f0c835" />
              </div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'white', marginBottom: '0.25rem', fontFamily: "'Outfit', sans-serif" }}>{f.title}</h3>
              <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
