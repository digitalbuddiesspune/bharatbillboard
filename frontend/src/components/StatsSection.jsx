import { useState, useEffect, useRef } from 'react'

const STATS = [
  {
    value: 5,
    label: 'Happy Clients',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2C9.24 2 7 4.24 7 7c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h2v2c0 .55.45 1 1 1s1-.45 1-1v-2h2c.55 0 1-.45 1-1v-4.26c1.81-1.27 3-3.36 3-5.74 0-2.76-2.24-5-5-5zm0 2c1.65 0 3 1.35 3 3s-1.35 3-3 3-3-1.35-3-3 1.35-3 3-3z" />
      </svg>
    ),
  },
  {
    value: 160,
    label: 'Qualified Team Members',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
  },
  {
    value: 50,
    label: 'Employers',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
  },
  {
    value: 20,
    label: 'Vendor tie-ups',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2L9 6h2v2H9l-2 4h2v2H7l2 4 2-3v2h2v-2l2 3 2-4h-2v-2h2l-2-4h-2V6h2L12 2z" />
      </svg>
    ),
  },
  {
    value: 50,
    label: 'Cities',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M18 11c0-.7-.12-1.37-.34-2H20V7h-4V5h-2v2H6.34C6.12 9.63 6 10.3 6 11H4v2h2c0 .7.12 1.37.34 2H4v2h4v2h2v-2h6v2h2v-2h4v-2h-2.34c.22-.63.34-1.3.34-2h2v-2h-2zm-6 3c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
      </svg>
    ),
  },
  {
    value: 870,
    label: 'Verticals',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M5 9.2h3V19H5V9.2zM10.6 5h2.8v14h-2.8V5zm5.6 8H19v6h-2.8v-6z" />
      </svg>
    ),
  },
]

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
      // easeOutQuart for smooth slowdown at end
      const eased = 1 - (1 - progress) ** 4
      setCount(Math.floor(eased * end))
      if (progress < 1) rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [end, duration, start])

  return count
}

function StatCard({ stat, isVisible }) {
  const count = useCountUp(stat.value, 2000, isVisible)

  return (
    <div className="flex flex-col items-center text-center p-6 md:p-8">
      <div className="text-[#1e3a5f] mb-3" aria-hidden>
        {stat.icon}
      </div>
      <span className="text-3xl md:text-4xl font-bold text-orange-500 tabular-nums">
        {count}+
      </span>
      <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
    </div>
  )
}

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) setIsVisible(true)
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className="w-full py-12 md:py-16 px-4"
      style={{ backgroundColor: '#E8EEF4' }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-10" style={{ color: '#1e3a5f' }}>
          Best. Creative and Modern Company
        </h2>
        <div className="bg-gray-100 rounded-2xl shadow-md overflow-hidden border border-gray-200/80">
          <div className="grid grid-cols-2 md:grid-cols-3">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="border-b border-r border-gray-200 even:border-r-0 md:even:border-r [&:nth-child(3n)]:border-r-0 last:border-r-0 [&:nth-last-child(-n+3)]:border-b-0"
              >
                <StatCard stat={stat} isVisible={isVisible} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
