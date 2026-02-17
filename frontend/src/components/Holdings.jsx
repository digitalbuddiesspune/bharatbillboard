import { useState, useEffect } from 'react';

function useBillboardImage() {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    import('../assets/images/Billboard.png').then((m) => setSrc(m.default)).catch(() => {});
  }, []);
  return src;
}

const FEATURED_CARDS = [
  {
    title: 'Hoarding/Billboard',
    bg: 'linear-gradient(135deg, #5B9BD5 0%, #2E6DB4 100%)',
    cta: 'Start your marketing Now!',
    button: 'Explore More',
    imageKey: 'billboard',
  },
  {
    title: 'Unipole or Monopole',
    bg: '#A8E6CF',
    cta: 'Start your marketing Now!',
    button: 'Explore More',
    imageKey: null,
  },
  {
    title: 'Metro Pillars / Metro Portals',
    bg: '#CFF0FF',
    cta: 'Start your marketing Now!',
    button: 'Explore More',
    imageKey: null,
  },
  {
    title: 'Foot Over Bridge',
    bg: '#BEE6FD',
    cta: 'Start your marketing Now!',
    button: 'Explore More',
    imageKey: null,
  },
  {
    title: 'Non Traditional OOH',
    bg: '#D3CFF0',
    cta: 'Start your marketing Now!',
    button: 'Explore More',
    imageKey: null,
  },
  {
    title: 'Center Medians & Pole Kiosk',
    bg: '#B0C4DE',
    cta: 'Start your marketing Now!',
    button: 'Explore More',
    imageKey: null,
  },
];

const SMALL_CATEGORIES = [
  'Hoardings', 'Billboard', 'Unipole', 'Monopole', 'Flyover', 'Spans', 'Center Medians', 'Airports',
  'Railways', 'Foot Over Bridge', 'Pole Kiosk', 'Metro Pillars', 'Metro Portals', 'Bus Shelter', 'Bus Bays', 'Gantries',
  'Arches', 'Bus', 'Cab Ads', 'Popular Categories', 'Digital Screens', 'Wall Wraps', 'Street Furniture', 'Transit',
];

const PROMO_CARDS = [
  { bg: '#FFF2E6', icon: 'bell' },
  { bg: '#E6F2FF', icon: 'clock', label: '24*7 support' },
  { bg: '#FBE6EF', icon: 'percent' },
  { bg: '#FFF8E6', icon: 'trophy' },
  { bg: '#E6FFF2', icon: 'megaphone' },
  { bg: '#E6F2FF', icon: 'alert' },
];

function PlaceholderIllustration({ type }) {
  const base = 'w-full h-24 flex items-center justify-center';
  if (type === 'unipole') return <div className={base}><div className="w-12 h-20 border-2 border-gray-600 rounded-t-lg bg-white/50" /></div>;
  if (type === 'metro') return <div className={base}><div className="w-16 h-10 border-2 border-gray-600 rounded bg-red-200" /></div>;
  if (type === 'bridge') return <div className={base}><div className="w-20 h-8 border-2 border-gray-600 rounded" /></div>;
  if (type === 'digital') return <div className={base}><div className="w-8 h-16 border-2 border-gray-600 rounded bg-gray-100" /></div>;
  if (type === 'kiosk') return <div className={base}><div className="flex gap-1"><div className="w-6 h-14 rounded bg-gray-200" /><div className="w-6 h-10 rounded bg-gray-200" /><div className="w-6 h-16 rounded bg-gray-200" /></div></div>;
  return <div className={base}><div className="w-16 h-12 border-2 border-gray-600 rounded bg-white/50" /></div>;
}

export default function Holdings() {
  const billboardImage = useBillboardImage();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F5FA' }}>
      <div className="max-w-[1400px] mx-auto px-4 py-8 md:py-12">
        {/* Section 1: Featured category cards */}
        <section className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto lg:overflow-visible">
            {FEATURED_CARDS.map((card, i) => {
              const cardImage = card.imageKey === 'billboard' ? billboardImage : null;
              return (
              <article
                key={card.title}
                className="rounded-2xl overflow-hidden flex-shrink-0 min-w-[260px] lg:min-w-0 flex flex-col"
                style={{
                  background: card.bg,
                  minHeight: '320px',
                }}
              >
                <div className="p-4 flex-1 flex flex-col">
                  <div className="text-xs font-medium text-black/70 mb-1">भारत Billboard</div>
                  <h2 className="text-lg font-bold text-gray-900 mb-1">{card.title}</h2>
                  <p className="text-sm text-gray-800 mb-4">{card.cta}</p>
                  <div className="flex-1 flex items-center justify-center my-2">
                    {cardImage ? (
                      <img src={cardImage} alt="" className="max-h-28 w-auto object-contain" />
                    ) : (
                      <PlaceholderIllustration
                        type={
                          i === 1 ? 'unipole' : i === 2 ? 'metro' : i === 3 ? 'bridge'
                            : i === 4 ? 'digital' : i === 5 ? 'kiosk' : 'billboard'
                        }
                      />
                    )}
                  </div>
                  <button
                    type="button"
                    className="mt-auto w-full py-2 rounded-lg bg-white/90 text-gray-900 font-semibold text-sm hover:bg-white transition-colors"
                  >
                    {card.button}
                  </button>
                </div>
              </article>
            );
            })}
          </div>
        </section>

        {/* Section 2: Small icon grid */}
        <section className="mb-12">
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
            {SMALL_CATEGORIES.map((label) => (
              <div
                key={label}
                className="rounded-xl bg-white p-4 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow min-h-[100px]"
              >
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-2 text-gray-500">
                  <span className="text-lg font-bold text-gray-400">{label.charAt(0)}</span>
                </div>
                <span className="text-xs font-medium text-gray-700 leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Promotional cards */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {PROMO_CARDS.map((card, i) => (
              <div
                key={i}
                className="rounded-2xl p-5 flex items-center gap-4 min-h-[100px]"
                style={{ backgroundColor: card.bg }}
              >
                <div className="w-12 h-12 rounded-xl bg-white/80 flex items-center justify-center text-2xl shrink-0">
                  {card.icon === 'bell' && '🔔'}
                  {card.icon === 'clock' && '🕐'}
                  {card.icon === 'percent' && '%'}
                  {card.icon === 'trophy' && '🏆'}
                  {card.icon === 'megaphone' && '📢'}
                  {card.icon === 'alert' && '⏰'}
                </div>
                <p className="text-sm font-medium text-gray-800">
                  Save upto 40% with intelligent alerts{card.label ? ` ${card.label}` : ''}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
