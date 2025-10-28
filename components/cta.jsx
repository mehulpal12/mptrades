export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Begin Your Trading Journey Today</h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Join thousands of successful traders who have transformed their financial future with BENZZ Trading. Start
          learning proven strategies and master the markets today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold">
            Start Free Trial
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
            Schedule Consultation
          </button>
        </div>
      </div>
    </section>
  )
}
