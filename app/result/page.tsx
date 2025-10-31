'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function Result() {
  const searchParams = useSearchParams();
  const status = searchParams.get('status');

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-8">
      <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-md">
        {status === 'success' ? (
          <>
            <div className="text-6xl mb-6">✅</div>
            <h1 className="text-4xl font-bold text-green-600 mb-4">Booking Confirmed!</h1>
            <p className="text-gray-700 mb-8">Check your email for details.</p>
          </>
        ) : (
          <>
            <div className="text-6xl mb-6">❌</div>
            <h1 className="text-4xl font-bold text-red-600 mb-4">Booking Failed</h1>
          </>
        )}
        <Link href="/" className="inline-block mt-6 px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700">
          Back to Home
        </Link>
      </div>
    </div>
  );
}