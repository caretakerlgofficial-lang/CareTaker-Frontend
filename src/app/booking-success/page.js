'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2, Download, Copy, ArrowRight, AlertTriangle } from 'lucide-react';

function SuccessContent() {
  const params = useSearchParams();
  const token = params.get('token');
  const type = params.get('type');
  const id = params.get('id');

  const copyToken = () => { navigator.clipboard.writeText(token || ''); alert('Token copied!'); };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl border border-primary-100 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}
          className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} className="text-green-500" />
        </motion.div>
        <h1 className="text-3xl font-bold text-dark-900 font-[family-name:var(--font-family-heading)] mb-2">Booking Confirmed!</h1>
        <p className="text-dark-500 mb-8">Your {type === 'storage' ? 'storage' : 'shuttle'} booking has been confirmed.</p>

        {token && (
          <div className="bg-primary-50 rounded-2xl p-6 mb-6">
            <p className="text-sm text-dark-500 mb-2">Your Token Number</p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl font-bold text-dark-900 font-mono">{token}</span>
              <button onClick={copyToken} className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                <Copy size={18} className="text-primary-600" />
              </button>
            </div>
          </div>
        )}

        {token && (
          <div className="mb-6 flex justify-center">
            <div className="p-4 bg-white rounded-2xl shadow-md border border-gray-100">
              <QRCodeSVG value={JSON.stringify({ token, type, id })} size={160} fgColor="#1a1a1a" bgColor="#ffffff" />
            </div>
          </div>
        )}

        {type === 'storage' && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-start gap-3 text-left">
            <AlertTriangle size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">Important!</p>
              <p className="text-sm text-amber-700">Please write your token number <strong>{token}</strong> on the luggage sticker during pickup.</p>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Link href={type === 'storage' ? '/dashboard/student' : '/track'}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 rounded-xl font-semibold">
            {type === 'storage' ? 'View Bookings' : 'Track Ride'} <ArrowRight size={18} />
          </Link>
          <Link href="/" className="px-6 py-3 border border-gray-200 rounded-xl text-dark-600 font-medium hover:bg-gray-50">Home</Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function BookingSuccess() {
  return <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" /></div>}><SuccessContent /></Suspense>;
}
