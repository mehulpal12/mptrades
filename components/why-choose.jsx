const reasons = [
  {
    id: 1,
    icon: "🎓",
    title: "10+ Years Experience",
    description: "Proven track record in financial markets with consistent trading success.",
  },
  {
    id: 2,
    icon: "📚",
    title: "Structured Learning",
    description: "Complete trading curriculum designed for both beginners and professionals.",
  },
  {
    id: 3,
    icon: "✅",
    title: "800+ Successful Students",
    description: "Join thousands of traders who have transformed their trading careers.",
  },
  {
    id: 4,
    icon: "🚀",
    title: "Responsive Support",
    description: "Get timely assistance and guidance throughout your trading journey.",
  },
]

export default function WhyChoose() {
  return (
    <section className="py-2 md:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Why Choose BENZZ Trading</h2>
          <p className="text-gray-600">Your Success is Our Priority</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason) => (
            <div key={reason.id} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <span className="text-3xl">{reason.icon}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{reason.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
