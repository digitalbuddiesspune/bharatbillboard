// Reliable image URLs (Picsum: consistent per seed, always works)
const CITIES = [
  {
    id: 'delhi',
    name: 'Delhi',
    subtitle: 'New Delhi',
    price: 2259,
    image: 'https://picsum.photos/seed/delhi-fare/400/260',
    alt: 'Delhi',
  },
  {
    id: 'nagpur',
    name: 'Nagpur',
    subtitle: 'Civil line',
    price: 1259,
    image: 'https://picsum.photos/seed/nagpur-fare/400/260',
    alt: 'Nagpur',
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    subtitle: 'Suburban',
    price: 2299,
    image: 'https://picsum.photos/seed/mumbai-fare/400/260',
    alt: 'Mumbai',
  },
  {
    id: 'bhopal',
    name: 'Bhopal',
    subtitle: 'Sehore',
    price: 1159,
    image: 'https://picsum.photos/seed/bhopal-fare/400/260',
    alt: 'Bhopal',
  },
  {
    id: 'nashik',
    name: 'Nashik',
    subtitle: 'Varuni',
    price: 1559,
    image: 'https://picsum.photos/seed/nashik-fare/400/260',
    alt: 'Nashik',
  },
]

function FareCard({ city }) {
  const formattedPrice = new Intl.NumberFormat('en-IN').format(city.price)

  return (
    <article className="flex-shrink-0 w-[280px] sm:w-[300px] bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-[400/260] overflow-hidden rounded-t-2xl">
        <img
          src={city.image}
          alt={city.alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="text-gray-900 font-semibold text-lg">
          {city.name}, <span className="font-normal text-gray-600">{city.subtitle}</span>
        </h3>
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-gray-800 font-medium">
            ₹{formattedPrice} <span className="text-gray-500 font-normal text-sm">onwards</span>
          </p>
          <button
            type="button"
            className="px-4 py-2 rounded-xl border-2 border-orange-500 text-orange-500 font-semibold text-sm whitespace-nowrap hover:bg-orange-50 transition-colors"
          >
            Book now
          </button>
        </div>
      </div>
    </article>
  )
}

export default function CheapestFears() {
  return (
    <section
      className="w-full py-10 md:py-14 px-4 md:px-6"
      style={{ backgroundColor: '#EDF2F7' }}
    >
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8" style={{ color: '#2D3748' }}>
          Cheapest Fares From
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {CITIES.map((city) => (
            <FareCard key={city.id} city={city} />
          ))}
        </div>
      </div>
    </section>
  )
}
