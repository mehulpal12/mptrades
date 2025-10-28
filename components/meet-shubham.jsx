export default function MeetShubham() {
  return (
    <section className="py-4 md:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Shubham Gupta</h2>
            <p className="text-gray-600 text-sm uppercase tracking-wide mb-4">Your Trading Mentor</p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              With over 10 years of experience in financial markets, Shubham Gupta is a seasoned trader and educator.
              His expertise spans multiple asset classes and trading strategies, making him the perfect guide for your
              trading journey.
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              Having successfully trained 800+ individuals, Shubham's teaching methodology focuses on practical
              application. His strategies have been proven in real market conditions, helping traders achieve consistent
              results.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <div className="text-3xl font-bold text-blue-600">15+</div>
                <div className="text-gray-600">Years Trading</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">800+</div>
                <div className="text-gray-600">Students Trained</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img src="https://static.readdy.ai/image/5652503d187843d0602ee0d55d47346e/f4a74e50f4cbb00207351858f7daea27.png" alt="Shubham Gupta" className="w-full rounded-2xl shadow-lg" />
            <div className="absolute bottom-6 right-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg">
              Market Expert <br />
              <span>since 2010</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
