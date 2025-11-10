export default function FeaturedAreas() {
  const areas = [
    {
      name: 'Beverly Hills',
      image: '/hero-images/house1.jpg',
      description: 'Luxury estates and celebrity homes in the heart of Hollywood'
    },
    {
      name: 'Malibu',
      image: '/hero-images/house2.jpg',
      description: 'Oceanfront properties with stunning Pacific views'
    },
    {
      name: 'West Hollywood',
      image: '/hero-images/house3.jpg',
      description: 'Trendy urban living with vibrant nightlife and culture'
    },
    {
      name: 'Santa Monica',
      image: '/hero-images/house4.jpg',
      description: 'Beachfront living with world-class amenities and dining'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Areas
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover exceptional properties in Los Angeles' most sought-after neighborhoods
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {areas.map((area, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={area.image}
                  alt={area.name}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">View Properties</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{area.name}</h3>
              <p className="text-gray-600">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}