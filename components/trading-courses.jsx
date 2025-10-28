const courses = [
  {
    id: 1,
    icon: "📈",
    title: "Intraday Trading",
    description:
      "Master the art of intraday trading with proven strategies, technical analysis, and risk management techniques.",
  },
  {
    id: 2,
    icon: "📊",
    title: "Swing Trading",
    description:
      "Learn to capitalize on market swings with advanced charting techniques and position sizing strategies.",
  },
  {
    id: 3,
    icon: "🎯",
    title: "Futures Trading",
    description: "Explore futures markets with advanced strategies, leverage management, and portfolio optimization.",
  },
  {
    id: 4,
    icon: "⚙️",
    title: "Options Trading",
    description: "Master complex options strategies, Greeks, and advanced portfolio management techniques.",
  },
  {
    id: 5,
    icon: "🌍",
    title: "Global Markets",
    description:
      "Trade international markets with insights into forex, commodities, and emerging market opportunities.",
  },
]

export default function TradingCourses() {
  return (
    <section className="py-2 md:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Trading Courses</h2>
          <p className="text-gray-600">Master Every Aspect of Financial Markets</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition">
              <div className="text-4xl mb-4">{course.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{course.title}</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">{course.description}</p>
              <button className="w-full bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800 transition font-semibold">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
