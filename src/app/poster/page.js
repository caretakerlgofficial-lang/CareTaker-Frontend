'use client';
import { motion } from 'framer-motion';
import { Shield, Truck, Compass, Tag, CheckCircle2, Star, Sparkles, MapPin, QrCode, Phone, Mail, Globe } from 'lucide-react';
import Link from 'next/link';

export default function PosterPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex flex-col items-center justify-center print:bg-white print:p-0 print:m-0">
      {/* Control Banner for Web View */}
      <div className="max-w-[794px] w-full mb-6 bg-white rounded-2xl p-4 shadow-md flex items-center justify-between border border-gray-200 print:hidden">
        <div>
          <h2 className="font-bold text-dark-900 text-sm flex items-center gap-1.5">
            <Sparkles size={16} className="text-primary-500" /> Interactive A4 Print Poster
          </h2>
          <p className="text-xs text-dark-500 mt-0.5">Designed to print perfectly on standard A4 paper (8.27in x 11.69in)</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => window.print()} 
            className="px-4 py-2 bg-gradient-to-r from-primary-400 to-primary-500 hover:shadow-md text-dark-900 rounded-xl text-xs font-bold transition-all">
            🖨️ Print Poster
          </button>
          <Link 
            href="/"
            className="px-4 py-2 border border-gray-200 text-dark-700 hover:bg-gray-50 rounded-xl text-xs font-semibold transition-colors text-center">
            Back to Home
          </Link>
        </div>
      </div>

      {/* A4 Poster Container */}
      {/* 794px x 1123px represents standard A4 dimensions at 96 DPI */}
      <div id="caretaker-a4-poster" 
        className="w-[794px] h-[1123px] bg-white shadow-2xl relative overflow-hidden flex flex-col border border-gray-200 print:shadow-none print:border-none print:w-full print:h-[297mm] print:overflow-visible">
        
        {/* Background Styling */}
        <div className="absolute inset-0 bg-[#faf9f6] z-0" />
        {/* Visual Gradients & Circles */}
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-primary-100/40 blur-3xl z-0" />
        <div className="absolute top-[40%] -right-40 w-96 h-96 rounded-full bg-amber-100/30 blur-3xl z-0" />
        <div className="absolute -bottom-40 left-10 w-96 h-96 rounded-full bg-orange-100/30 blur-3xl z-0" />

        {/* Diagonal Header Shape (matching high-fidelity generated poster) */}
        <div className="absolute top-0 right-0 w-[45%] h-[200px] bg-gradient-to-br from-primary-400 to-primary-500 z-0 skew-x-[-15deg] origin-top-right rounded-bl-3xl shadow-lg print:skew-x-[-15deg]" />

        {/* Content Layer */}
        <div className="relative z-10 flex-1 flex flex-col p-12 justify-between">
          
          {/* Header Section */}
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <span className="inline-flex items-center gap-1 bg-[#fff3c4] border border-[#fce588] text-[#b06d0b] text-[10px] uppercase font-bold tracking-wider rounded-full px-3 py-1 mb-3">
                <Sparkles size={10} /> Trusted by 2000+ LPU Students
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-dark-900 font-[family-name:var(--font-family-heading)] leading-none">
                CARETAKER
              </h1>
              <p className="text-xs uppercase font-semibold tracking-widest text-[#f0a500] mt-1 font-mono">
                Travel Stress-Free
              </p>
            </div>
            
            {/* Logo area within the skewed header */}
            <div className="w-[30%] text-right pr-4 text-dark-900">
              <p className="font-black text-lg tracking-tighter">Secure. Store. Ride.</p>
              <p className="text-[10px] text-dark-700 mt-0.5">Vacation companion</p>
            </div>
          </div>

          {/* Slogan & Intro Banner */}
          <div className="mt-8 bg-dark-900 text-white rounded-2xl p-6 shadow-md border border-dark-800 flex items-center justify-between">
            <div className="flex-1 pr-4">
              <h2 className="text-lg font-bold text-primary-400 leading-snug">
                Ultimate Luggage Storage & Shuttle Service
              </h2>
              <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                Going home for vacations? Don&apos;t worry about carrying heavy bags or finding rides. We store, care, and deliver, plus get you to the station securely!
              </p>
            </div>
            <div className="flex flex-col items-center pl-4 border-l border-dark-700/60 flex-shrink-0">
              <div className="p-2 bg-[#f0a500] rounded-xl text-dark-900 shadow-md">
                <Shield size={24} />
              </div>
              <span className="text-[9px] text-gray-400 mt-1.5 uppercase font-bold tracking-wider">100% Secure</span>
            </div>
          </div>

          {/* Main Grid: Columns for Storage vs Shuttle */}
          <div className="grid grid-cols-2 gap-8 mt-8 flex-1">
            
            {/* COLUMN 1: LUGGAGE STORAGE */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200/80 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-[#b06d0b] flex items-center justify-center">
                    <Truck size={18} />
                  </div>
                  <h3 className="font-bold text-dark-900 text-base">Secure Student Storage</h3>
                </div>
                
                <p className="text-[11px] text-dark-500 leading-relaxed mb-4">
                  Leave your boxes and luggage on campus with complete confidence. 
                </p>

                {/* Features Checklists */}
                <ul className="space-y-2 mb-6">
                  {[
                    'Doorstep pickup & direct delivery back',
                    'Unique Token & QR-code logging',
                    '24/7 security & CCTV storage vaults',
                    'Flexible storage up to 90 days',
                    'Affordable starting packs for LPU students',
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[10px] text-dark-700">
                      <CheckCircle2 size={11} className="text-[#f0a500] mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Storage Pricing Block */}
              <div className="bg-[#faf9f6] rounded-xl p-3 border border-gray-100 text-center">
                <p className="text-[9px] uppercase tracking-wider text-dark-500 font-bold">Storage Base Plan</p>
                <p className="text-xl font-extrabold text-dark-900 mt-0.5">₹1,499<span className="text-xs font-normal text-dark-500"> / 60 Days</span></p>
                <p className="text-[8px] text-[#b06d0b] mt-0.5 font-medium">Includes free doorstep campus pickup!</p>
              </div>
            </div>

            {/* COLUMN 2: TRANSIT SHUTTLE */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200/80 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <Compass size={18} className="animate-spin-slow" />
                  </div>
                  <h3 className="font-bold text-dark-900 text-base">Campus Transit Shuttles</h3>
                </div>

                <p className="text-[11px] text-dark-500 leading-relaxed mb-4">
                  Travel comfortably to airport hubs and stations with live GPS tracking.
                </p>

                {/* Features Checklists */}
                <ul className="space-y-2 mb-6">
                  {[
                    'Shuttle bookings directly through our site',
                    'Live vehicle tracking maps for peace of mind',
                    'Trusted, verified professional drivers',
                    'Convenient pickups from all campus hostles',
                    'Fixed, transparent pricing - no surge costs',
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[10px] text-dark-700">
                      <CheckCircle2 size={11} className="text-[#3b82f6] mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shuttle Pricing Block */}
              <div className="bg-[#faf9f6] rounded-xl p-3 border border-gray-100 text-center">
                <p className="text-[9px] uppercase tracking-wider text-dark-500 font-bold">LPU Campus Shuttle</p>
                <p className="text-xl font-extrabold text-dark-900 mt-0.5">₹349<span className="text-xs font-normal text-dark-500"> / Passenger</span></p>
                <p className="text-[8px] text-blue-500 mt-0.5 font-medium">Equipped with active Live GPS Map tracking!</p>
              </div>
            </div>

          </div>

          {/* Testimonial Section */}
          <div className="mt-8 bg-amber-500/5 rounded-2xl p-4 border border-amber-500/10 text-center">
            <div className="flex justify-center gap-0.5 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={10} fill="#f0a500" className="text-[#f0a500]" />
              ))}
            </div>
            <p className="text-[10px] italic text-dark-700 font-medium">
              &quot;CareTaker made summer vacations completely stress-free! I booked storage for my suitcases and took the airport shuttle in one go. Highly recommended!&quot;
            </p>
            <p className="text-[8px] font-bold text-dark-500 mt-1">— Souvik S., LPU CSE Student</p>
          </div>

          {/* Footer Call to Action & Contact Details */}
          <div className="mt-8 pt-6 border-t border-gray-200/60 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-1.5 bg-dark-900 rounded-lg text-white shadow-md">
                <QrCode size={40} className="text-[#f0a500]" />
              </div>
              <div>
                <p className="text-[11px] font-extrabold text-dark-900 uppercase tracking-wide">Book Your Space Today!</p>
                <p className="text-[9px] text-dark-500">Scan QR Code or visit site to sign up instantly</p>
              </div>
            </div>

            <div className="text-right space-y-1 text-[9px] text-dark-700 font-medium">
              <p className="flex items-center justify-end gap-1.5"><Globe size={11} className="text-primary-600" /> CareTakerApp.com</p>
              <p className="flex items-center justify-end gap-1.5"><Mail size={11} className="text-primary-600" /> support@caretakerapp.com</p>
              <p className="flex items-center justify-end gap-1.5"><Phone size={11} className="text-primary-600" /> 1-800-CARE-TAKE (Toll Free)</p>
            </div>
          </div>

        </div>
      </div>

      {/* CSS Rules specifically for beautiful printing */}
      <style jsx global>{`
        @media print {
          body {
            background-color: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          #caretaker-a4-poster {
            width: 210mm !important;
            height: 297mm !important;
            box-shadow: none !important;
            border: none !important;
            margin: 0 !important;
            padding: 0 !important;
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            background-color: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
