'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Plus, Minus, ArrowRight } from 'lucide-react';

const baseItems = ['1 Mattress', '2 Bags (any kind)', '1 Pillow', '1 Blanket', '1 Bucket + Mug Pair'];
const BASE_PRICE = 1499, EXTRA_ITEM = 100, EXTRA_DAY = 50;

export default function PricingSection() {
  const [extraItems, setExtraItems] = useState(0);
  const [extraDays, setExtraDays] = useState(0);
  const total = BASE_PRICE + extraItems * EXTRA_ITEM + extraDays * EXTRA_DAY;

  return (
    <section style={{ padding: '6rem 0' }} id="pricing">
      <div className="container-xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#d48806', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Transparent Pricing</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, fontFamily: "'Outfit', sans-serif", color: '#0a0a0a', marginTop: '0.5rem' }}>Simple & Affordable</h2>
          <p style={{ color: '#3a3a3a', marginTop: '1rem', maxWidth: '32rem', marginLeft: 'auto', marginRight: 'auto' }}>One plan. No hidden fees. Calculate your exact cost below.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem', maxWidth: '64rem', marginLeft: 'auto', marginRight: 'auto' }}>
          <style jsx>{`@media(min-width:1024px){.pricing-grid{grid-template-columns:1fr 1fr !important;}}`}</style>
          <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }}>
            {/* Package Card */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              style={{ backgroundColor: 'white', borderRadius: '1.5rem', padding: '2rem', boxShadow: '0 10px 40px rgba(0,0,0,0.08)', border: '1px solid #fff3c4', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: '8rem', height: '8rem', backgroundColor: 'rgba(255,243,196,0.5)', borderRadius: '50%', filter: 'blur(40px)', transform: 'translate(50%, -50%)' }} />
              <div style={{ position: 'relative', zIndex: 10 }}>
                <span style={{ display: 'inline-block', padding: '0.25rem 0.75rem', backgroundColor: '#fff3c4', color: '#b06d0b', fontSize: '0.75rem', fontWeight: 600, borderRadius: '9999px', marginBottom: '1rem' }}>BASE PACKAGE</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: 800, color: '#0a0a0a', fontFamily: "'Outfit', sans-serif" }}>₹{BASE_PRICE}</span>
                  <span style={{ color: '#3a3a3a', fontSize: '0.875rem' }}>/ 60 days</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0' }}>
                  {baseItems.map((item, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#1e1e1e', padding: '0.5rem 0' }}>
                      <div style={{ width: '1.25rem', height: '1.25rem', borderRadius: '50%', backgroundColor: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Check size={12} color="#16a34a" />
                      </div>
                      <span style={{ fontSize: '0.875rem' }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ padding: '1rem', backgroundColor: '#fffbea', borderRadius: '1rem' }}>
                  {['Doorstep Pickup & Delivery', 'CCTV Monitored Storage', 'Token + QR Verification', 'Insured Belongings'].map((f, i) => (
                    <p key={i} style={{ fontSize: '0.875rem', color: '#2a2a2a', padding: '0.15rem 0' }}>✦ {f}</p>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Calculator Card */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              style={{ background: 'linear-gradient(135deg, #0a0a0a, #141414)', borderRadius: '1.5rem', padding: '2rem', color: 'white', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: '10rem', height: '10rem', backgroundColor: 'rgba(240,165,0,0.1)', borderRadius: '50%', filter: 'blur(60px)' }} />
              <div style={{ position: 'relative', zIndex: 10 }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: "'Outfit', sans-serif", marginBottom: '1.5rem' }}>Price Calculator</h3>

                {/* Extra Items */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.5rem', display: 'block' }}>Extra Items (₹{EXTRA_ITEM}/item)</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={() => setExtraItems(Math.max(0, extraItems - 1))} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', backgroundColor: '#2a2a2a', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Minus size={16} />
                    </button>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700, width: '3rem', textAlign: 'center' }}>{extraItems}</span>
                    <button onClick={() => setExtraItems(extraItems + 1)} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', backgroundColor: '#f0a500', border: 'none', color: '#0a0a0a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Extra Days */}
                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.5rem', display: 'block' }}>Extra Days (₹{EXTRA_DAY}/day)</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={() => setExtraDays(Math.max(0, extraDays - 1))} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', backgroundColor: '#2a2a2a', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Minus size={16} />
                    </button>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700, width: '3rem', textAlign: 'center' }}>{extraDays}</span>
                    <button onClick={() => setExtraDays(extraDays + 1)} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', backgroundColor: '#f0a500', border: 'none', color: '#0a0a0a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div style={{ borderTop: '1px solid #2a2a2a', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.25rem' }}><span>Base Package</span><span>₹{BASE_PRICE}</span></div>
                  {extraItems > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.25rem' }}><span>{extraItems} Extra Items</span><span>₹{extraItems * EXTRA_ITEM}</span></div>}
                  {extraDays > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.25rem' }}><span>{extraDays} Extra Days</span><span>₹{extraDays * EXTRA_DAY}</span></div>}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 700, marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #2a2a2a' }}>
                    <span>Total</span>
                    <span className="gradient-text">₹{total}</span>
                  </div>
                </div>

                <Link href="/storage" className="btn-shine"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '1rem', background: 'linear-gradient(to right, #f0c835, #f0a500)', color: '#0a0a0a', borderRadius: '1rem', fontWeight: 600, fontSize: '1.125rem', textDecoration: 'none', border: 'none', cursor: 'pointer' }}>
                  Book Now <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
