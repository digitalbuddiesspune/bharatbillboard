import { useState } from 'react'

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'How do I book a billboard on your website?',
    answer: (
      <>
        I was amazed at how easy the installation process was! The{' '}
        <strong>instructions were clear, and I had the billboard up in no time</strong>. It was a
        hassle-free experience, and I'm really impressed with the quality. Highly recommend!
      </>
    ),
  },
  {
    id: 2,
    question: 'What is the cost of booking a billboard?',
    answer: 'Pricing varies by location, size, and duration. Use our search to view rates for your chosen city and format.',
  },
  {
    id: 3,
    question: 'What is the cost of booking a billboard?',
    answer: 'You can filter by city, type (hoarding, unipole, metro, etc.), and availability on our Holdings or Explore City pages.',
  },
  {
    id: 4,
    question: 'What is the cost of booking a billboard?',
    answer: 'Yes. We support short-term campaigns. Minimum duration depends on the inventory; details are shown on each listing.',
  },
  {
    id: 5,
    question: 'What is the cost of booking a billboard?',
    answer: 'After booking, our team will confirm and share next steps. You can track the status in your account dashboard.',
  },
]

function FaqAccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        className="w-full flex items-center gap-3 px-4 py-4 text-left hover:bg-gray-50/50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-500 text-white shrink-0 font-bold text-lg">
          ?
        </span>
        <span className="flex-1 font-medium text-gray-800 pr-2">{item.question}</span>
        <span
          className={`flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-600 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      {isOpen && (
        <div className="px-4 pb-4 pt-0">
          <div className="pl-[52px] text-gray-600 text-sm leading-relaxed">
            {item.answer}
          </div>
        </div>
      )}
    </div>
  )
}

function CityIllustration() {
  return (
    <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center">
      <svg
        viewBox="0 0 400 320"
        className="w-full h-full drop-shadow-lg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sky gradient */}
        <defs>
          <linearGradient id="sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#BFDBFE" />
            <stop offset="100%" stopColor="#E0E7FF" />
          </linearGradient>
          <linearGradient id="billboard-frame" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5B21B6" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
          <linearGradient id="building" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill="url(#sky)" />
        {/* Clouds */}
        <ellipse cx="80" cy="50" rx="35" ry="18" fill="white" opacity="0.9" />
        <ellipse cx="320" cy="70" rx="40" ry="20" fill="white" opacity="0.9" />
        {/* Back buildings - skyscrapers */}
        <rect x="40" y="140" width="50" height="180" fill="#93C5FD" rx="4" />
        <rect x="95" y="100" width="45" height="220" fill="#A5B4FC" rx="4" />
        <rect x="260" y="120" width="55" height="200" fill="#93C5FD" rx="4" />
        <rect x="318" y="160" width="48" height="160" fill="#A5B4FC" rx="4" />
        {/* Reddish-brown building */}
        <rect x="145" y="200" width="75" height="120" fill="url(#building)" rx="4" />
        <rect x="155" y="210" width="18" height="22" fill="#5B21B6" rx="2" />
        <rect x="178" y="210" width="18" height="22" fill="#5B21B6" rx="2" />
        <rect x="155" y="238" width="18" height="22" fill="#5B21B6" rx="2" />
        <rect x="178" y="238" width="18" height="22" fill="#5B21B6" rx="2" />
        {/* Plant on roof */}
        <ellipse cx="182" cy="198" rx="12" ry="8" fill="#22C55E" />
        {/* Ground / grass */}
        <rect x="0" y="295" width="400" height="25" fill="#86EFAC" />
        <rect x="140" y="305" width="90" height="15" fill="#FDE047" rx="4" />
        {/* Billboard */}
        <rect x="218" y="160" width="95" height="70" fill="url(#billboard-frame)" rx="4" />
        <rect x="223" y="165" width="85" height="60" fill="white" rx="2" />
        <rect x="228" y="155" width="8" height="12" fill="#5B21B6" rx="1" />
        <rect x="248" y="155" width="8" height="12" fill="#5B21B6" rx="1" />
        <rect x="268" y="155" width="8" height="12" fill="#5B21B6" rx="1" />
        <rect x="288" y="155" width="8" height="12" fill="#5B21B6" rx="1" />
        <rect x="255" y="235" width="30" height="12" fill="#5B21B6" rx="2" />
        {/* Blimp */}
        <ellipse cx="320" cy="55" rx="42" ry="22" fill="white" stroke="#5B21B6" strokeWidth="2" />
        <path d="M300 55 L280 75 L280 85 L300 85 Z" fill="#5B21B6" />
        <path d="M300 45 L280 25 L280 35 L300 45 Z" fill="#EAB308" />
      </svg>
    </div>
  )
}

export default function FAQSection() {
  const [openId, setOpenId] = useState(1)

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      className="w-full py-12 md:py-16 px-4"
      style={{ backgroundColor: '#F5F8FC' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="">
         

          {/* Right - FAQ */}
          <div className="order-1 lg:order-2">
            <p className="text-gray-500 text-sm mb-1 text-center">Founder & CEO, Nagpur</p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center" style={{ color: '#1e3a5f' }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => (
                <FaqAccordionItem
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
