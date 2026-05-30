'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { XCircle, RefreshCw, ArrowRight } from 'lucide-react';

export default function PaymentFailed() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-red-100 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}
          className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
          <XCircle size={40} className="text-red-500" />
        </motion.div>
        <h1 className="text-3xl font-bold text-dark-900 font-[family-name:var(--font-family-heading)] mb-2">Payment Failed</h1>
        <p className="text-dark-500 mb-8">Don&apos;t worry, your money is safe. If debited, it will be refunded within 5-7 business days.</p>
        <div className="flex gap-3">
          <button onClick={() => window.history.back()}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 rounded-xl font-semibold">
            <RefreshCw size={18} /> Try Again
          </button>
          <Link href="/" className="px-6 py-3.5 border border-gray-200 rounded-xl text-dark-600 font-medium hover:bg-gray-50 flex items-center gap-1">
            Home <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
