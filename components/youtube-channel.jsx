export default function YouTubeChannel() {
  return (
    <section className="py-2 md:py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Our YouTube Channel</h2>
          <p className="text-gray-600">900k+ Subscribers Learning Trading Daily</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Daily Market Analysis & Trading Tips</h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Join thousands of traders who rely on our daily market analysis and trading tips. Our YouTube channel has
              become the go-to resource for both beginners and experienced traders seeking reliable market insights and
              actionable trading strategies.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">900k+</div>
                <div className="text-sm text-gray-600">Subscribers</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-gray-600">Videos</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">Daily</div>
                <div className="text-sm text-gray-600">Updates</div>
              </div>
            </div>

            <button className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition font-semibold flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.615 3.175c-3.899-1.592-9.93-1.592-13.83 0C2.267 4.87.5 8.754.5 12s1.767 7.13 5.285 8.825c3.9 1.592 9.93 1.592 13.83 0 3.518-1.695 5.285-5.58 5.285-8.825s-1.767-7.13-5.285-8.825zm-3.08 9.75V8.96c0-.44.504-.804.895-.804.39 0 .895.364.895.804v3.965c0 .44-.504.804-.895.804-.391 0-.895-.364-.895-.804zm-4.477 0V8.96c0-.44.504-.804.895-.804.39 0 .895.364.895.804v3.965c0 .44-.504.804-.895.804-.391 0-.895-.364-.895-.804z" />
              </svg>
              Subscribe Now
            </button>
          </div>

          <div>
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/youtube-video-thumbnail-trading-chart-with-play-bu-Mw2tybrV2R8pjOoSCcW7gp7S8MmCCn.jpg" className="w-full rounded-lg shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  )
}
