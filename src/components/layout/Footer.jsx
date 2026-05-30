'use client';
import Link from 'next/link';
import { Package, Bus, MapPin, Phone, Mail, Globe, ExternalLink, Heart } from 'lucide-react';

const footerLinks = {
  Services: [
    { label: 'Luggage Storage', href: '/storage' },
    { label: 'Shuttle Booking', href: '/shuttle' },
    { label: 'Track Rider', href: '/track' },
    { label: 'Pricing', href: '/pricing' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
  ],
  Support: [
    { label: 'FAQ', href: '/#faq' },
    { label: 'Help Center', href: '/contact' },
    { label: 'Student Guide', href: '/about' },
    { label: 'Safety', href: '/about#security' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-300 via-primary-500 to-accent-orange" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center">
                <span className="text-xl font-bold text-dark-900 font-[family-name:var(--font-family-heading)]">C</span>
              </div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-family-heading)]">CareTaker</h2>
            </div>
            <p className="text-dark-500 text-sm leading-relaxed max-w-sm mb-6">
              Ultimate solution for your precious luggage. Secure storage and shuttle services designed exclusively for LPU students.
            </p>
            <div className="flex gap-3">
              {[Globe, ExternalLink, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-dark-700 hover:bg-primary-500 flex items-center justify-center transition-all duration-300 group">
                  <Icon size={18} className="text-dark-500 group-hover:text-dark-900 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-dark-500 hover:text-primary-300 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Bar */}
        <div className="flex flex-wrap gap-6 py-6 border-t border-dark-700 mb-6">
          <a href="tel:+911234567890" className="flex items-center gap-2 text-sm text-dark-500 hover:text-primary-300 transition-colors">
            <Phone size={14} /> +91 12345 67890
          </a>
          <a href="mailto:support@caretaker.in" className="flex items-center gap-2 text-sm text-dark-500 hover:text-primary-300 transition-colors">
            <Mail size={14} /> support@caretaker.in
          </a>
          <span className="flex items-center gap-2 text-sm text-dark-500">
            <MapPin size={14} /> Lovely Professional University, Punjab
          </span>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-dark-800">
          <p className="text-xs text-dark-600">
            © {new Date().getFullYear()} CareTaker. All rights reserved.
          </p>
          <p className="text-xs text-dark-600 flex items-center gap-1">
            Made with <Heart size={12} className="text-red-500 fill-red-500" /> for LPU Students
          </p>
        </div>
      </div>
    </footer>
  );
}
