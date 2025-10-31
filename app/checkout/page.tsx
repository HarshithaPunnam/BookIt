'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Checkout() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const experienceId = searchParams.get('experienceId');
    const slot = JSON.parse(searchParams.get('slot') || '{}');
    setData({ experienceId, slot });
  }, [searchParams]);

  if (!data) return <div className="p-16 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        <div className="space-y-4 text-lg">
          <p><strong>Experience ID:</strong> {data.experienceId}</p>
          <p><strong>Date:</strong> {data.slot.date}</p>
          <p><strong>Time:</strong> {data.slot.time}</p>
        </div>
        <button
          onClick={() => router.push(`/result?status=success`)}
          className="mt-8 w-full py-4 bg-green-600 text-white rounded-xl font-bold text-xl hover:bg-green-700"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}