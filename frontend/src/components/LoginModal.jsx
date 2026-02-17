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

export default function LoginModal({ open, onClose, onOpenSignup }) {
  const logoImg = useLogo()
  const [step, setStep] = useState('phone') // 'phone' | 'otp'
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [agreeTerms, setAgreeTerms] = useState(false)

  if (!open) return null

  const handleRequestOtp = (e) => {
    e.preventDefault()
    if (!agreeTerms) return
    setStep('otp')
  }

  const handleLogin = (e) => {
    e.preventDefault()
    // Dummy login
    onClose()
  }

  const handleClose = (e) => {
    e?.stopPropagation?.()
    onClose?.()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden
      />
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-xl overflow-visible z-10"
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

        <div className="pt-8 pb-6 px-6 overflow-hidden">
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
            Welcome to Bharat Billboards
          </h2>
          <p className="text-center text-gray-500 text-sm mt-1">
            Best. Creative and Modern Company
          </p>

          {step === 'phone' ? (
            <form onSubmit={handleRequestOtp} className="mt-6 space-y-4">
              <div>
                <label htmlFor="login-phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile number or Email
                </label>
                <input
                  id="login-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter mobile or email"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-600">
                  I agree to the <a href="/terms" className="text-blue-600 hover:underline">Terms of Use</a> and{' '}
                  <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a>
                </span>
              </label>
              <button
                type="submit"
                disabled={!agreeTerms}
                className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Send OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <p className="text-sm text-gray-600">
                OTP sent to <strong>{phone}</strong>{' '}
                <button type="button" onClick={() => setStep('phone')} className="text-blue-600 hover:underline">
                  Change
                </button>
              </p>
              <div>
                <label htmlFor="login-otp" className="block text-sm font-medium text-gray-700 mb-1">
                  Enter OTP
                </label>
                <input
                  id="login-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="6-digit OTP"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <button
                type="button"
                className="text-sm text-blue-600 hover:underline"
              >
                Resend OTP
              </button>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
              >
                Log in
              </button>
            </form>
          )}

          <p className="mt-4 text-center text-sm text-gray-600">
            Don&apos;t have an account?{' '}
            <button type="button" onClick={onOpenSignup} className="font-medium text-blue-600 hover:underline">
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
