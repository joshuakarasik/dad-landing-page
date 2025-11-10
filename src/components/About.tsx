export default function About() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              About Bruce Karasik
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              With over 20 years of experience in the real estate industry, Bruce Karasik has
              established himself as a trusted advisor and premier real estate professional.
              His dedication to exceptional service and deep market knowledge has helped
              countless families find their dream homes.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Bruce specializes in luxury residential properties and commercial real estate,
              bringing a wealth of experience and a personalized approach to every transaction.
              His commitment to integrity, professionalism, and client satisfaction sets him
              apart in the competitive real estate market.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">500+</div>
                <div className="text-gray-600">Properties Sold</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">20+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="/bruce-photo.png"
              alt="Bruce Karasik"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
