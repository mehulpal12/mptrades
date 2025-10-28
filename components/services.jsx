const services = [
  {
    id: 1,
    icon: "👨‍🏫",
    title: "Professional Training",
    description: "Comprehensive trading education with personalized coaching and real-time market analysis.",
  },
  {
    id: 2,
    icon: "📋",
    title: "Portfolio Management",
    description: "Professional portfolio management services with risk assessment and financial goal planning.",
  },
  {
    id: 3,
    icon: "📊",
    title: "Market Insights",
    description: "Daily market analysis, trading signals, and actionable insights for informed decision-making.",
  },
  {
    id: 4,
    icon: "🔐",
    title: "Crypto Guidance",
    description: "Navigate the cryptocurrency market with expert guidance and risk management strategies.",
  },
]

export default function Services() {
  return (
    <section className="py-2 md:py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Our Services</h2>
          <p className="text-gray-600">Comprehensive Trading Solutions</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-lg p-8 text-center hover:shadow-lg transition">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
