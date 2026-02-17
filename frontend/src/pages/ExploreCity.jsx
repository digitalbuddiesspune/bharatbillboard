import { Link } from 'react-router-dom'

// Reliable image URLs (Picsum: consistent per seed, always works)
const CITIES = [
  {
    id: 'mumbai',
    name: 'Mumbai',
    region: 'Maharashtra',
    image: 'https://picsum.photos/seed/mumbai-city/600/400',
    alt: 'Mumbai',
    listings: '2,450+',
  },
  {
    id: 'delhi',
    name: 'Delhi',
    region: 'NCR',
    image: 'https://picsum.photos/seed/delhi-india/600/400',
    alt: 'Delhi',
    listings: '3,120+',
  },
  {
    id: 'bangalore',
    name: 'Bengaluru',
    region: 'Karnataka',
    image: 'https://picsum.photos/seed/bangalore-skyline/600/400',
    alt: 'Bengaluru',
    listings: '1,890+',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    region: 'Telangana',
    image: 'https://picsum.photos/seed/hyderabad-city/600/400',
    alt: 'Hyderabad',
    listings: '1,540+',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    region: 'Tamil Nadu',
    image: 'https://picsum.photos/seed/chennai-tamil/600/400',
    alt: 'Chennai',
    listings: '1,230+',
  },
  {
    id: 'pune',
    name: 'Pune',
    region: 'Maharashtra',
    image: 'https://picsum.photos/seed/pune-maharashtra/600/400',
    alt: 'Pune',
    listings: '980+',
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    region: 'West Bengal',
    image: 'https://picsum.photos/seed/kolkata-city/600/400',
    alt: 'Kolkata',
    listings: '1,670+',
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    region: 'Gujarat',
    image: 'https://picsum.photos/seed/ahmedabad-gujarat/600/400',
    alt: 'Ahmedabad',
    listings: '1,100+',
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    region: 'Rajasthan',
    image: 'https://picsum.photos/seed/jaipur-rajasthan/600/400',
    alt: 'Jaipur',
    listings: '760+',
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    region: 'Uttar Pradesh',
    image: 'https://picsum.photos/seed/lucknow-up/600/400',
    alt: 'Lucknow',
    listings: '890+',
  },
  {
    id: 'nagpur',
    name: 'Nagpur',
    region: 'Maharashtra',
    image: 'https://picsum.photos/seed/nagpur-mh/600/400',
    alt: 'Nagpur',
    listings: '540+',
  },
  {
    id: 'kochi',
    name: 'Kochi',
    region: 'Kerala',
    image: 'https://picsum.photos/seed/kochi-kerala/600/400',
    alt: 'Kochi',
    listings: '420+',
  },
]

function CityCard({ city }) {
  return (
    <Link
      to={`/city/${city.id}`}
      className="group block rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={city.image}
          alt={city.alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          aria-hidden
        />
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h3 className="text-xl font-bold">{city.name}</h3>
          <p className="text-white/90 text-sm mt-0.5">{city.region}</p>
          <p className="text-white/80 text-xs mt-2">{city.listings} listings</p>
          <span className="inline-flex items-center gap-2 mt-3 text-amber-300 font-semibold text-sm group-hover:gap-3 transition-all">
            Explore
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function ExploreCity() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F7FAFC' }}>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Explore your city
          </h1>
          <p className="mt-4 text-slate-300 text-lg max-w-2xl mx-auto">
            Find billboards, hoardings and OOH inventory across India. Select a city to see available listings.
          </p>
        </div>
      </div>

      {/* Listing grid */}
      <div className="max-w-7xl mx-auto px-4 lg:px-0 py-10 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {CITIES.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
      </div>
    </div>
  )
}
