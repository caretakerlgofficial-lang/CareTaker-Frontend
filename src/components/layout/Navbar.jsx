'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { Menu, X, LayoutDashboard, LogOut, ChevronDown } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/storage', label: 'Storage' },
  { href: '/shuttle', label: 'Shuttle' },
  { href: '/track', label: 'Track' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout, loading } = useAuth();
  const isDashboard = pathname?.startsWith('/dashboard');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); setDropdownOpen(false); }, [pathname]);
  if (isDashboard) return null;

  const getDashboardLink = () => {
    if (!user) return '/auth/login';
    if (user.role === 'admin') return '/dashboard/admin';
    if (user.role === 'driver') return '/dashboard/driver';
    return '/dashboard/student';
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'all 0.5s',
        padding: scrolled ? '0.5rem 0' : '1rem 0',
        backgroundColor: scrolled ? 'rgba(255,255,255,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(243,215,92,0.1)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(252,229,136,0.5)' : 'none',
      }}
    >
      <div className="container-xl" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', background: 'linear-gradient(135deg, #f3d75c, #f0a500)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(240,165,0,0.3)' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0a0a0a', fontFamily: "'Outfit', sans-serif" }}>C</span>
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0a0a0a', fontFamily: "'Outfit', sans-serif", lineHeight: 1, margin: 0 }}>CareTaker</h1>
            <p style={{ fontSize: '0.625rem', color: '#3a3a3a', lineHeight: 1, marginTop: '0.15rem' }}>Secure • Store • Travel</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'none', alignItems: 'center', gap: '0.25rem' }} className="desktop-nav">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}
              style={{
                padding: '0.5rem 1rem', borderRadius: '0.75rem', fontSize: '0.875rem', fontWeight: 500,
                textDecoration: 'none', transition: 'all 0.3s',
                backgroundColor: pathname === link.href ? 'rgba(243,215,92,0.3)' : 'transparent',
                color: pathname === link.href ? '#0a0a0a' : '#2a2a2a',
              }}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div style={{ display: 'none', alignItems: 'center', gap: '0.75rem' }} className="desktop-nav">
          {loading ? (
            <div className="skeleton-loader" style={{ width: '6rem', height: '2.5rem', borderRadius: '0.75rem' }} />
          ) : user ? (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setDropdownOpen(!dropdownOpen)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '0.75rem', backgroundColor: 'rgba(255,243,196,0.5)', border: 'none', cursor: 'pointer' }}>
                <div style={{ width: '2rem', height: '2rem', borderRadius: '0.5rem', background: 'linear-gradient(135deg, #f0c835, #ff8c42)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white' }}>{user.full_name?.[0]}</span>
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#141414', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.full_name?.split(' ')[0]}</span>
                <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: dropdownOpen ? 'rotate(180deg)' : 'none' }} />
              </button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                    style={{ position: 'absolute', right: 0, marginTop: '0.5rem', width: '14rem', backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.12)', border: '1px solid #fff3c4', overflow: 'hidden', zIndex: 100 }}>
                    <div style={{ padding: '0.75rem', borderBottom: '1px solid #fffbea' }}>
                      <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#141414' }}>{user.full_name}</p>
                      <p style={{ fontSize: '0.75rem', color: '#3a3a3a' }}>{user.email}</p>
                      <span style={{ display: 'inline-block', marginTop: '0.25rem', padding: '0.125rem 0.5rem', fontSize: '0.625rem', fontWeight: 500, backgroundColor: '#fff3c4', color: '#b06d0b', borderRadius: '9999px', textTransform: 'capitalize' }}>{user.role}</span>
                    </div>
                    <div style={{ padding: '0.25rem' }}>
                      <Link href={getDashboardLink()} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.875rem', color: '#1e1e1e', textDecoration: 'none', borderRadius: '0.75rem' }}>
                        <LayoutDashboard size={16} /> Dashboard
                      </Link>
                      <button onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.875rem', color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer', width: '100%', borderRadius: '0.75rem' }}>
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link href="/auth/login" style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem', fontWeight: 500, color: '#1e1e1e', textDecoration: 'none' }}>Login</Link>
              <Link href="/auth/register" className="btn-shine"
                style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem', fontWeight: 600, background: 'linear-gradient(to right, #f0c835, #f0a500)', color: '#0a0a0a', borderRadius: '0.75rem', boxShadow: '0 4px 15px rgba(240,165,0,0.3)', textDecoration: 'none' }}>
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="mobile-menu-btn"
          style={{ padding: '0.5rem', borderRadius: '0.75rem', border: 'none', background: 'none', cursor: 'pointer' }}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            style={{ overflow: 'hidden' }}>
            <div className="container-xl" style={{ paddingTop: '1rem', paddingBottom: '1.5rem' }}>
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  style={{ display: 'block', padding: '0.75rem 1rem', borderRadius: '0.75rem', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', color: pathname === link.href ? '#0a0a0a' : '#2a2a2a', backgroundColor: pathname === link.href ? 'rgba(243,215,92,0.3)' : 'transparent' }}>
                  {link.label}
                </Link>
              ))}
              <hr style={{ margin: '0.75rem 0', border: 'none', borderTop: '1px solid rgba(252,229,136,0.5)' }} />
              {user ? (
                <>
                  <Link href={getDashboardLink()} style={{ display: 'block', padding: '0.75rem 1rem', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', color: '#1e1e1e', borderRadius: '0.75rem' }}>Dashboard</Link>
                  <button onClick={logout} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.875rem', fontWeight: 500, color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer', borderRadius: '0.75rem' }}>Logout</button>
                </>
              ) : (
                <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.5rem' }}>
                  <Link href="/auth/login" style={{ flex: 1, textAlign: 'center', padding: '0.75rem', borderRadius: '0.75rem', fontSize: '0.875rem', fontWeight: 500, border: '1px solid #f3d75c', color: '#1e1e1e', textDecoration: 'none' }}>Login</Link>
                  <Link href="/auth/register" style={{ flex: 1, textAlign: 'center', padding: '0.75rem', borderRadius: '0.75rem', fontSize: '0.875rem', fontWeight: 600, background: 'linear-gradient(to right, #f0c835, #f0a500)', color: '#0a0a0a', textDecoration: 'none' }}>Sign Up</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .desktop-nav { display: none !important; }
        .mobile-menu-btn { display: block !important; }
        @media (min-width: 1024px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </motion.nav>
  );
}
