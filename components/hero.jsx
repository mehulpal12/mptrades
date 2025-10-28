"use client"
import React from 'react';
import { Users, Clock, Globe } from 'lucide-react';

export default function Hero() {
  return (
    <div className="min-h-screen  from-slate-50 via-blue-50 to-slate-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-20 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl lg:text-5xl tracking-widest letter-spacing-0.1em font-extrabold mb-4">
                <span className="text-blue-800">BENZZ</span>
                <br />
                <span className="text-slate-700">TRADING</span>
              </h1>

              <h2 className="text-3xl lg:text-3xl tracking-widest letter-spacing-0.1em font-extrabold text-slate-800 mb-6">
                Master the Market with <br /> Confidence
              </h2>
              
              <p className=" text-slate-600 leading-relaxed">
                Transform your trading journey with expert guidance from Shubham Gupta. 
                13+ years of experience, 400+ successful learners, and proven strategies 
                for Indian & global markets.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-blue-800 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Start Learning
              </button>
              <button className="px-8 py-4 bg-white text-blue-800 font-semibold rounded-lg border-2 border-blue-800 hover:bg-blue-800 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Consult Now
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-2 pt-4">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="text-slate-700 ">400+ Learners</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-slate-700 ">13+ Years Experience</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-blue-600" />
                <span className="text-slate-700 ">Global Markets</span>
              </div>
            </div>
          </div>

          {/* Right Content - Trading Chart Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="aspect-video bg-slate-900 relative">
                {/* Trading Chart Simulation */}
                <div className="absolute inset-0 p-6">
                  {/* Chart Header */}
                  <div className="flex justify-between items-center mb-4">
                    <div className="space-y-1">
                      <div className="text-green-400 text-2xl font-bold">28,450.75</div>
                      <div className="text-green-400 text-sm">+245.50 (0.87%)</div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Candlestick Chart Representation */}
                  <svg className="w-full h-48" viewBox="0 0 400 200">
                    <defs>
                      <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{stopColor: '#10b981', stopOpacity: 0.3}} />
                        <stop offset="100%" style={{stopColor: '#10b981', stopOpacity: 0}} />
                      </linearGradient>
                    </defs>
                    
                    {/* Chart Line */}
                    <polyline
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      points="0,150 50,120 100,140 150,90 200,110 250,70 300,85 350,60 400,80"
                    />
                    
                    {/* Area under the line */}
                    <polygon
                      fill="url(#chartGradient)"
                      points="0,150 50,120 100,140 150,90 200,110 250,70 300,85 350,60 400,80 400,200 0,200"
                    />
                  </svg>

                  {/* Volume Bars */}
                  <div className="flex items-end justify-between h-12 gap-1 mt-4">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t ${
                          Math.random() > 0.5 ? 'bg-green-500' : 'bg-red-500'
                        } opacity-60`}
                        style={{ height: `${Math.random() * 100}%` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}






// "use client";
// import Image from "next/image";

// export default function Home() {
//   return (
//     <main className="relative flex flex-col justify-center min-h-screen  overflow-hidden">
//       {/* 🔹 Background image */}
//       <div className="absolute w-full h-full inset-15 start-1/3">
//         <img
//           src="https://images.stockcake.com/public/9/6/1/961b1ccb-0128-4162-8392-4d25f0bf3ad6_large/trading-desk-monitors-stockcake.jpg" // ← replace with your image name in /public
//           alt="Trading background"
//           className="object-cover opacity-80"
//         />
//       </div>

//       {/* 🔹 Content */}
//       <div className="max-w-6xl mx-20 md:-mt-46 px-6 md:px-12 ">
//         <div className="max-w-xl">
//           <h1 className="text-5xl md:text-6xl font-bold text-blue-700 mb-2">
//             BENZZ
//           </h1>
//           <h2 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-8">
//             TRADING
//           </h2>

//           <h3 className="text-2xl font-semibold text-gray-900 mb-4">
//             Master the Market with Confidence
//           </h3>
//           <p className="text-gray-700 mb-8 leading-relaxed">
//             Transform your trading journey with expert guidance from Shubham
//             Gupta. 13+ years of experience, 400+ successful learners, and proven
//             strategies for Indian & global markets.
//           </p>

//           {/* Buttons */}
//           <div className="flex flex-wrap gap-4 mb-8">
//             <button className="bg-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition">
//               Start Learning
//             </button>
//             <button className="border-2 border-blue-700 text-blue-700 px-6 py-3 rounded-lg font-medium hover:bg-blue-700 hover:text-white transition">
//               Consult Now
//             </button>
//           </div>

//           {/* Info Row */}
//           <div className="flex flex-wrap gap-6 text-gray-700 text-sm">
//             <div className="flex items-center gap-2">
//               <span>👥</span>
//               <p>400+ Learners</p>
//             </div>
//             <div className="flex items-center gap-2">
//               <span>⏱️</span>
//               <p>13+ Years Experience</p>
//             </div>
//             <div className="flex items-center gap-2">
//               <span>🌍</span>
//               <p>Global Markets</p>
//             </div>
//           </div>
//         </div>


       
//       </div>
//     </main>
//   );
// }


// import { MdOutlinePersonOutline } from "react-icons/md";
// import { CiClock2 } from "react-icons/ci";
// import { CiGlobe } from "react-icons/ci";
// export default function Home() {
//   return (
//     <main className="min-h-screen  from-blue-50 via-white to-blue-100">
//       {/* Container */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-2 ">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//           {/* Left Content */}
//           <div className="-mt-20">
//             {/* Logo */}
//             <div className="">
//               <h1 className="text-5xl lg:text-5xl font-extrabold">
//                 <span className="text-blue-800">BENZZ</span>
//               </h1>
//               <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-500">TRADING</h2>
//             </div>

//             {/* Main Headline */}
//             <div className="">
//               <h3 className="text-4xl lg:text-4xl font-bold text-black leading-tight">
//                 Master the Market with Confidence
//               </h3>

//               {/* Description */}
//               <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
//                 Transform your trading journey with expert guidance from Shubham Gupta. 13+ years of experience, 400+
//                 successful learners, and proven strategies for Indian & global markets.
//               </p>
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4 pt-6">
//               <button className="px-8 py-4 bg-blue-800 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 ">
//                 Start Learning
//               </button>
//               <button className="px-8 py-4 border-2 border-blue-800 text-blue-800 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200 ">
//                 Consult Now
//               </button>
//             </div>

//             {/* Stats */}
//             <div className="flex flex-col sm:flex-row gap-2 pt-6  border-gray-200">
//               <div className="flex items-center ">
//                 <div className="w-6 h-6 text-blue-600">
//                   <MdOutlinePersonOutline />
//                 </div>
//                 <span className="text-gray-700 ">400+ Learners</span>
//               </div>
//               <div className="flex items-center ">
//                 <div className="w-6 h-6 text-blue-600">
//                   <CiClock2 />
//                 </div>
//                 <span className="text-gray-700 font-medium">13+ Years Experience</span>
//               </div>
//               <div className="flex items-center ">
//                 <div className="w-6 h-6 text-blue-600 mt-2">
//                   <CiGlobe />
//                 </div>
//                 <span className="text-gray-700 font-medium">Global Markets</span>
//               </div>
//             </div>
//           </div>

//           {/* Right Image */}
//           <div className="relative hidden lg:block">
//             <div className="relative w-full h-96 lg:h-full">
//               <img
//                 src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/trading-platform-dashboard-with-charts-and-market--omndP2185f7M9sFk5Nvvjb8SzBAlH5.jpg"
//                 alt="Trading platform dashboard showing market charts and analysis"
//                 className="w-full h-full object-cover rounded-lg shadow-2xl"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Footer Credit */}
//       <div className="fixed bottom-4 right-4 flex items-center gap-2 text-sm text-gray-600">
//         <span>Designed by</span>
//         <span className="font-semibold text-blue-800">Mehul pal</span>
//       </div>
//     </main>
//   )
// }
