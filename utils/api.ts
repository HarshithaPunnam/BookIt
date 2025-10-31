// frontend/utils/api.ts

export interface Experience {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  availableSlots: { date: string; times: string[] }[];
}

// Mock data – includes your original + 3 new experiences
const mock: Experience[] = [
  {
    id: '1',
    title: 'Skydiving Adventure',
    description: 'Jump from 10,000 ft with a certified instructor',
    price: 299,
    imageUrl: 'https://cdn.pixabay.com/photo/2017/12/13/07/23/skydiving-3016196_1280.jpg',
    availableSlots: [
      { date: '2025-11-05', times: ['10:00 AM', '2:00 PM'] },
      { date: '2025-11-06', times: ['11:00 AM'] },
    ],
  },
  {
    id: '2',
    title: 'Premium Wine Tasting Tour',
    description: 'Visit 4 vineyards and taste 20+ wines',
    price: 89,
    imageUrl: 'https://media.rezgo.com/6022/73880/85262.jpg',
    availableSlots: [
      { date: '2025-11-05', times: ['2:00 PM', '5:00 PM'] },
      { date: '2025-11-06', times: ['1:00 PM'] },
    ],
  },
  {
    id: '4',
    title: 'Hot Air Balloon Sunrise',
    description: 'Float above the valley at dawn with champagne toast',
    price: 249,
    imageUrl: 'https://img.freepik.com/premium-photo/majestic-hot-air-balloon-sunrise_98396-98434.jpg',
    availableSlots: [
      { date: '2025-11-05', times: ['5:30 AM'] },
      { date: '2025-11-06', times: ['5:30 AM'] },
    ],
  },
  {
    id: '5',
    title: 'Scuba Diving Certification',
    description: 'Get PADI certified and explore coral reefs',
    price: 399,
    imageUrl: 'https://wallpapercave.com/wp/DMRY3zX.jpg',
    availableSlots: [
      { date: '2025-11-05', times: ['8:00 AM'] },
      { date: '2025-11-07', times: ['8:00 AM'] },
    ],
  },
  {
    id: '6',
    title: 'Street Food Adventure Tour',
    description: 'Taste 15 authentic local dishes with a foodie guide',
    price: 65,
    imageUrl: 'https://assets.tourtrivia.com/uploads/global_flavors_culinary_journey_through_street_foods_4977791fd4.jpg',
    availableSlots: [
      { date: '2025-11-05', times: ['6:00 PM', '7:30 PM'] },
      { date: '2025-11-06', times: ['6:00 PM'] },
    ],
  },
];

// Export the fetch function
export const fetchExperience = async (id: string): Promise<{ data: Experience }> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const found = mock.find((e) => e.id === id);
  if (!found) {
    throw new Error('Experience not found');
  }

  return { data: found };
};