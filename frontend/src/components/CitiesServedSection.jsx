import { useState, useEffect, useRef } from 'react'
import mapImage from '../assets/images/map.png'

const STATS = [
  { value: 20, label: 'Cities' },
  { value: 5, label: 'Driver partners' },
  { value: 870, label: 'Customers' },
]

// Positions as percentage (left, top) for pins on India map
const CITIES_ON_MAP = [
  { name: 'LUDHIANA', left: 42, top: 18 },
  { name: 'CHANDIGARH', left: 40, top: 20 },
  { name: 'JAIPUR', left: 32, top: 28 },
  { name: 'DELHI', left: 38, top: 25 },
  { name: 'LUCKNOW', left: 42, top: 30 },
  { name: 'AHMEDABAD', left: 22, top: 35 },
  { name: 'INDORE', left: 30, top: 38 },
  { name: 'NAGPUR', left: 38, top: 42 },
  { name: 'SURAT', left: 24, top: 40 },
  { name: 'MUMBAI', left: 26, top: 48 },
  { name: 'PUNE', left: 28, top: 48 },
  { name: 'HYDERABAD', left: 35, top: 52 },
  { name: 'BANGALORE', left: 32, top: 62 },
  { name: 'CHENNAI', left: 42, top: 62 },
  { name: 'KOCHI', left: 30, top: 72 },
  { name: 'KOLKATA', left: 52, top: 38 },
]

const SERVICE_TEXT =
  'We are serving in Delhi NCR, Bengaluru, Mumbai, Hyderabad, Ahmedabad, Jaipur, Pune, Kolkata, Surat, Chennai, Coimbatore, Indore, Nagpur, Chandigarh, Lucknow, Vadodara, Ludhiana, Kochi, Nashik and Kanpur.'

function useCountUp(end, duration, start) {
  const [count, setCount] = useState(0)
  const startRef = useRef(null)

  useEffect(() => {
    if (!start) return
    let rafId
    const step = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - (1 - progress) ** 4
      setCount(Math.floor(eased * end))
      if (progress < 1) rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [end, duration, start])

  return count
}

function StatItem({ value, label, isVisible }) {
  const count = useCountUp(value, 2000, isVisible)
  return (
    <div className="flex flex-col items-center">
      <span className="text-3xl md:text-4xl font-bold text-orange-400 tabular-nums">{count}+</span>
      <span className="text-white text-sm mt-1">{label}</span>
    </div>
  )
}

export default function CitiesServedSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) setIsVisible(true)
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className="w-full py-12 md:py-16 px-4 bg-[#1a1a1a] text-white"
    >
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
          Lorem Ipsum is simply dummy text & Dummy Text
        </h2>

        {/* Sub-bar */}
        <div className="flex items-center gap-3 rounded-xl px-4 py-3 mb-10 bg-amber-100 text-gray-900 max-w-3xl mx-auto">
          <svg className="w-6 h-6 shrink-0 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z" />
          </svg>
          <p className="text-sm md:text-base font-medium">
            Driver partners Lorem Ipsum is simply dummy text & Dummy Text
          </p>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 md:gap-16 py-6 border-y border-white/20">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-8">
              <StatItem value={stat.value} label={stat.label} isVisible={isVisible} />
              {i < STATS.length - 1 && (
                <div className="hidden md:block w-px h-12 bg-white/30" aria-hidden />
              )}
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="relative mt-10 mx-auto max-w-2xl">
          <div className="relative w-full aspect-[4/3] max-h-[420px] rounded-lg overflow-hidden shadow-xl">
            <img
              src={mapImage}
              alt="India map showing service cities"
              className="w-full h-full object-contain bg-slate-800/50"
            />
            {CITIES_ON_MAP.map((city) => (
              <div
                key={city.name}
                className="absolute flex items-center gap-1.5 py-1"
                style={{ left: `${city.left}%`, top: `${city.top}%`, transform: 'translate(-50%, -100%)' }}
              >
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-sm shrink-0" aria-hidden />
                <span className="whitespace-nowrap text-[10px] md:text-xs font-semibold text-white drop-shadow-lg">
                  {city.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom text */}
        <p className="mt-10 text-center text-white/90 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
          {SERVICE_TEXT}
        </p>
      </div>
    </section>
  )
}
