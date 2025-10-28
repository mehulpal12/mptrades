import Header from "@/components/header"
import Hero from "@/components/hero"
import MeetShubham from "@/components/meet-shubham"
import YouTubeChannel from "@/components/youtube-channel"
import TradingCourses from "@/components/trading-courses"
import Services from "@/components/services"
import WhyChoose from "@/components/why-choose"
import Testimonials from "@/components/testimonials"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <MeetShubham />
      <YouTubeChannel />
      <TradingCourses />
      <Services />
      <WhyChoose />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
