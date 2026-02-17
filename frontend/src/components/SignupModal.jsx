import { useState, useEffect } from 'react'

function useLogo() {
  const [logo, setLogo] = useState(null)
  useEffect(() => {
    import('../assets/images/logo.png')
      .then((m) => setLogo(m.default))
      .catch(() => {})
  }, [])
  return logo
}

export default function SignupModal({ open, onClose, onOpenLogin }) {
  const logoImg = useLogo()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [contact, setContact] = useState('')
  const [pincode, setPincode] = useState('')
  const [city, setCity] = useState('')

  useEffect(() => {
    if (!open) {
      setName('')
      setEmail('')
      setContact('')
      setPincode('')
      setCity('')
    }
  }, [open])

  if (!open) return null

  const handleClose = (e) => {
    e?.stopPropagation?.()
    onClose?.()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Dummy signup
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden
      />
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-visible z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 z-20 shrink-0"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="pt-8 pb-6 px-6 overflow-y-auto max-h-[calc(90vh-3rem)]">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            {logoImg ? (
              <img
                src={logoImg}
                alt="भारत Billboard"
                className="h-12 w-auto object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextElementSibling?.classList.remove('hidden')
                }}
              />
            ) : null}
            <span className={logoImg ? 'hidden text-xl font-bold' : 'text-xl font-bold'}>
              <span className="text-green-500">भारत</span> <span className="text-amber-500">Billboard</span>
            </span>
          </div>

          <h2 className="text-xl font-bold text-center text-gray-900 mt-2">
            Create account
          </h2>
          <p className="text-center text-gray-500 text-sm mt-1">
            Best. Creative and Modern Company
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="signup-name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                id="signup-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor="signup-contact" className="block text-sm font-medium text-gray-700 mb-1">
                Contact number
              </label>
              <input
                id="signup-contact"
                type="tel"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                maxLength={10}
                required
              />
            </div>
            <div>
              <label htmlFor="signup-pincode" className="block text-sm font-medium text-gray-700 mb-1">
                Pin code
              </label>
              <input
                id="signup-pincode"
                type="text"
                inputMode="numeric"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="6-digit pin code"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                maxLength={6}
                required
              />
            </div>
            <div>
              <label htmlFor="signup-city" className="block text-sm font-medium text-gray-700 mb-1">
                City
              </label>
              <input
                id="signup-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
            >
              Sign up
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <button type="button" onClick={onOpenLogin} className="font-medium text-blue-600 hover:underline">
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
