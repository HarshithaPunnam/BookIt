'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchExperience } from '../../../utils';
import Image from 'next/image';

interface Experience {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  availableSlots: { date: string; times: string[] }[];
}

interface SelectedSlot {
  date: string;
  time: string;
}

export default function Details({ params }: { params: Promise<{ id: string }> }) {
  const [experience, setExperience] = useState<Experience | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const { id } = await params;
        const res = await fetchExperience(id);
        setExperience(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [params]);

  if (loading) return <div className="p-16 text-center text-xl">Loading...</div>;
  if (!experience) return <div className="p-16 text-center text-red-600">Not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* IMAGE USING next/image */}
        <div className="relative h-80 w-full">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{experience.title}</h1>
          <p className="text-lg text-gray-700 mb-6">{experience.description}</p>
          <p className="text-3xl font-bold text-green-600 mb-8">${experience.price}</p>

          <h2 className="text-2xl font-semibold mb-4">Choose a Slot</h2>
          {experience.availableSlots.map((slot) => (
            <div key={slot.date} className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-lg text-indigo-700">{slot.date}</h3>
              <div className="flex flex-wrap gap-3 mt-3">
                {slot.times.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedSlot({ date: slot.date, time })}
                    className={`px-5 py-3 rounded-lg font-medium transition-all ${
                      selectedSlot?.date === slot.date && selectedSlot?.time === time
                        ? "bg-green-600 text-white shadow-md"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button
            onClick={() => {
              if (selectedSlot && experience.id) {
                const q = new URLSearchParams({
                  experienceId: experience.id,
                  slot: JSON.stringify(selectedSlot),
                }).toString();
                router.push(`/checkout?${q}`);
              }
            }}
            disabled={!selectedSlot}
            className="mt-8 w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-lg font-semibold rounded-xl shadow-lg disabled:opacity-50 hover:shadow-xl transition-all"
          >
            {selectedSlot ? "Proceed to Checkout →" : "Select a time slot"}
          </button>
        </div>
      </div>
    </div>
  );
}
