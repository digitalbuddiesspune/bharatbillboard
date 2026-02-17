import { useState } from 'react';
import homePageImage from '../assets/images/homePageImage.jpg';
import logo from '../assets/images/logo.png';

export default function HeroSection() {
  const [city, setCity] = useState('');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');

  const statusOptions = ['Available', 'Booked', 'Sold'];
  const typeOptions = ['Billboard', 'Unipole', 'Flyover', 'Metro Pillar', 'Center Median'];

  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background image + overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${homePageImage})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-teal-950/50" aria-hidden />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-20 md:pt-24 pb-8 md:pb-16">
        {/* Sub-branding (भारत Billboard) */}
        <div className="mb-6 md:mb-8">
          <div className="flex items-center gap-2 justify-center">
            <img src={logo} alt="भारत Billboard" className="h-8 w-auto md:h-10" />
            <span className="text-sm md:text-base font-semibold text-white">
              <span className="text-green-400">भारत</span>
              <span className="text-yellow-400">Billboard</span>
            </span>
          </div>
        </div>

        {/* Main title */}
        <div className="mb-8 md:mb-12 text-center max-w-3xl px-2">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">
            Find Your Perfect Billboard Space
          </h1>
          <p className="text-white/80 text-sm md:text-base lg:text-lg">
            Search and discover the best hoarding and billboard locations across India
          </p>
        </div>

        {/* Search bar - Responsive design */}
        <div className="w-full max-w-5xl mx-auto px-2 md:px-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg md:rounded-xl shadow-2xl overflow-hidden">
            {/* Desktop layout */}
            <div className="hidden md:flex items-stretch gap-0">
              {/* City/Location Input */}
              <div className="flex-1 flex items-center gap-3 px-4 py-4 border-r border-gray-200">
                <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="City, State or Area"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none placeholder:text-gray-500 text-gray-800 text-sm md:text-base"
                />
              </div>

              {/* Status Dropdown */}
              <div className="w-40 flex items-center gap-2 px-4 py-4 border-r border-gray-200">
                <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-gray-800 text-sm md:text-base cursor-pointer"
                >
                  <option value="">Status</option>
                  {statusOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Type Dropdown */}
              <div className="w-40 flex items-center gap-2 px-4 py-4 border-r border-gray-200">
                <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-gray-800 text-sm md:text-base cursor-pointer"
                >
                  <option value="">Type</option>
                  {typeOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Search Button */}
              <button
                type="button"
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-sm md:text-base transition-all shadow-lg"
              >
                <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search
              </button>
            </div>

            {/* Mobile layout */}
            <div className="md:hidden space-y-3 p-4">
              {/* City/Location Input */}
              <div className="flex items-center gap-3 px-3 py-3 bg-gray-50 rounded-lg border border-gray-200">
                <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="City, State or Area"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none placeholder:text-gray-500 text-gray-800 text-sm"
                />
              </div>

              {/* Status Dropdown */}
              <div className="flex items-center gap-3 px-3 py-3 bg-gray-50 rounded-lg border border-gray-200">
                <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-gray-800 text-sm cursor-pointer"
                >
                  <option value="">Select Status</option>
                  {statusOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Type Dropdown */}
              <div className="flex items-center gap-3 px-3 py-3 bg-gray-50 rounded-lg border border-gray-200">
                <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-gray-800 text-sm cursor-pointer"
                >
                  <option value="">Select Type</option>
                  {typeOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Search Button */}
              <button
                type="button"
                className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-sm rounded-lg transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
