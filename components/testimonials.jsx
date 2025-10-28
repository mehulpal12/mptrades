"use client"

import { useState } from "react"

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Trader",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/professional-woman-diverse-x99qTJySpGBT4ECiP8mYYq54It3qRx.png",
    text: "The trading strategies taught here have completely transformed my approach to the market. I've seen consistent profits within just 3 months of learning.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Investor",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/professional-man-EjTL2a6RHttJcU1ZnSOPrZU8P6hKq6.jpg",
    text: "Shubham's teaching methodology is exceptional. The practical approach combined with theoretical knowledge makes it easy to understand complex concepts.",
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  return (
    <section className="py-2 md:py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">What Our Students Say</h2>
          <p className="text-gray-600">Success Stories from Our Trading Community</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={testimonials[current].image || "/placeholder.svg"}
                alt={testimonials[current].name}
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h3 className="font-bold text-gray-900">{testimonials[current].name}</h3>
                <p className="text-gray-600 text-sm">{testimonials[current].role}</p>
              </div>
            </div>

            <div className="flex gap-1 mb-4">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <span key={i} className="text-yellow-400">
                  ★
                </span>
              ))}
            </div>

            <p className="text-gray-700 mb-8 leading-relaxed">"{testimonials[current].text}"</p>

            <div className="flex justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-3 h-3 rounded-full transition ${i === current ? "bg-blue-600" : "bg-gray-300"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
