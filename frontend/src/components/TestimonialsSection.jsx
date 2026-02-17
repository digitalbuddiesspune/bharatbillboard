const TESTIMONIAL_TEXT = (
  <>
    I was amazed at how easy the installation process was!{' '}
    <strong>The instructions were clear</strong>, and{' '}
    <strong>I had the billboard up in no time</strong>. It was a hassle-free experience, and I'm
    really impressed with the quality. Highly recommend!
  </>
)

const CARDS = [
  // Top row – no quote icon
  { bg: 'bg-amber-50', quoteIcon: false },
  { bg: 'bg-sky-50', quoteIcon: false },
  { bg: 'bg-purple-50', quoteIcon: false },
  // Bottom row – with quote icon
  { bg: 'bg-emerald-50', quoteIcon: true, quoteColor: 'text-emerald-500' },
  { bg: 'bg-amber-50', quoteIcon: true, quoteColor: 'text-amber-500' },
  { bg: 'bg-sky-50', quoteIcon: true, quoteColor: 'text-sky-500' },
]

const REVIEWER = {
  name: 'Vinay Pathak',
  titleTop: 'Nagpur',
  titleBottom: 'Founder & CEO, Nagpur',
}

function VeoliaLogo() {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
        <span className="text-white font-bold text-sm">V</span>
      </div>
      <span className="font-semibold text-gray-700 text-sm">VEOLIA</span>
    </div>
  )
}

function TestimonialCard({ card, index }) {
  const isBottomRow = index >= 3
  const subtitle = isBottomRow ? REVIEWER.titleBottom : REVIEWER.titleTop

  return (
    <article
      className={`${card.bg} rounded-2xl p-6 shadow-md flex flex-col min-h-[280px]`}
    >
      {card.quoteIcon && (
        <div className="flex items-start justify-between gap-2 mb-1">
          <span
            className={`text-7xl md:text-8xl font-serif leading-none select-none ${card.quoteColor ?? 'text-gray-400'}`}
            style={{ fontFamily: 'Georgia, serif' }}
            aria-hidden
          >
            “
          </span>
          <VeoliaLogo />
        </div>
      )}

      <p className="text-gray-700 text-sm leading-relaxed flex-1">
        {TESTIMONIAL_TEXT}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 font-semibold text-sm shrink-0">
            VP
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-sm">{REVIEWER.name}</p>
            <p className="text-gray-600 text-xs">{subtitle}</p>
          </div>
        </div>
        {!card.quoteIcon && <VeoliaLogo />}
      </div>
    </article>
  )
}

export default function TestimonialsSection() {
  return (
    <section
      className="w-full py-12 md:py-16 px-4"
      style={{ backgroundColor: '#EDF2F7' }}
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-800" style={{ color: '#1e3a5f' }}>
          See words from Our Happy Customer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {CARDS.map((card, i) => (
            <TestimonialCard key={i} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
