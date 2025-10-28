"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 ">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-blue-800">BENZZ <span className="text-gray-500">TRADING</span></div>

        <div className="hidden md:flex items-center gap-4">
          <Link href="#about" className="text-gray-700 hover:text-blue-600 transition">
            About
          </Link>
          <Link href="#courses" className="text-gray-700 hover:text-blue-600 transition">
            Courses
          </Link>
          <Link href="#services" className="text-gray-700 hover:text-blue-600 transition">
            Services
          </Link>
          <Link href="#reviews" className="text-gray-700 hover:text-blue-600 transition">
            Reviews
          </Link>
          <button className="bg-blue-800 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-4">
          <Link href="#about" className="block text-gray-700 hover:text-blue-600">
            About
          </Link>
          <Link href="#courses" className="block text-gray-700 hover:text-blue-600">
            Courses
          </Link>
          <Link href="#services" className="block text-gray-700 hover:text-blue-600">
            Services
          </Link>
          <Link href="#reviews" className="block text-gray-700 hover:text-blue-600">
            Reviews
          </Link>
          <button className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Get Started</button>
        </div>
      )}
       <div className="fixed bottom-4 right-4 flex items-center gap-2 text-sm text-gray-600">
        <span>Designed by</span>
        <span className="font-semibold text-gray-800">Mehul pal</span>
      </div>
    </header>
  )
}
