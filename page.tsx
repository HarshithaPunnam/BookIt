// app/page.tsx
import Link from 'next/link';

export default function Home() {
  const experiences = [
    // Adventure Category
     {
      id: "1",
      title: "Skydiving Adventure",
      description: "Jump from 10,000 ft with a certified instructor",
      price: 299,
      image: "https://cdn.pixabay.com/photo/2017/12/13/07/23/skydiving-3016196_1280.jpg",
      category: "Adventure"
    },
    {
      id: "2",
      title: "Premium Wine Tasting Tour",
      description: "Visit 4 vineyards and taste 20+ wines",
      price: 89,
      image: "https://media.rezgo.com/6022/73880/85262.jpg",
      category: "Food & Drink"
    },
    {
      id: "4",
      title: "Hot Air Balloon Sunrise",
      description: "Float above the valley at dawn with champagne toast",
      price: 249,
      image: "https://img.freepik.com/premium-photo/majestic-hot-air-balloon-sunrise_98396-98434.jpg",
      category: "Sightseeing"
    },
    {
      id: "5",
      title: "Scuba Diving Certification",
      description: "Get PADI certified and explore coral reefs",
      price: 399,
      image: "https://wallpapercave.com/wp/DMRY3zX.jpg",
      category: "Adventure"
    },
    {
      id: "6",
      title: "Street Food Adventure Tour",
      description: "Taste 15 authentic local dishes with a foodie guide",
      price: 65,
      image: "https://assets.tourtrivia.com/uploads/global_flavors_culinary_journey_through_street_foods_4977791fd4.jpg",
      category: "Food & Drink"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">BookIt</h1>
          <p className="text-xl text-gray-600 mb-8">Discover unforgettable experiences</p>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Popular Categories</h2>
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {['Adventure', 'Food & Drink', 'Sightseeing'].map((category) => (
              <div key={category} className="text-center p-4 bg-white rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-gray-800">{category}</h3>
                <p className="text-green-600 font-bold">{experiences.filter(e => e.category === category).length} Experiences</p>
              </div>
            ))}
          </div>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <Link key={exp.id} href={`/details/${exp.id}`} className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {exp.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{exp.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{exp.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-3xl font-bold text-green-600">${exp.price}</span>
                    <span className="text-sm text-gray-500">per person</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-500">More experiences coming soon...</p>
        </div>
      </div>
    </div>
  );
}