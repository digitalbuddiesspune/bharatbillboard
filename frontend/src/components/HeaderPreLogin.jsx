import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Logo from assets/images/logo.png (optional – fallback text shown if missing)
const useLogo = () => {
  const [logo, setLogo] = useState(null);
  useEffect(() => {
    import('../assets/images/logo.png')
      .then((m) => setLogo(m.default))
      .catch(() => {});
  }, []);
  return logo;
};

const navItems = [
  {
    label: 'Hoarding/Billboard',
    path: '/holdings',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-amber-500">
        <path d="M4 4h16v12H4V4zm2 2v8h12V6H6zm2 2h8v4H8V8z" />
      </svg>
    ),
  },
  {
    label: 'Unipole/Monopole',
    path: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-amber-500">
        <path d="M12 2L11 22h2L13 2h-1zm-2 6l-2 12h2l2-12H10zm6 0l2 12h2l-2-12h-2z" />
      </svg>
    ),
  },
  {
    label: 'Flyover/Spans',
    path: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-amber-500">
        <path d="M2 14h20v2H2v-2zm4-4h12v2H6v-2zm2-4h8v2H8V6z" />
      </svg>
    ),
  },
  {
    label: 'Center Medians / Pole Kiosk',
    path: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-amber-500">
        <path d="M12 4v16H8V4h4zm-2 2v12h2V6h-2zm8 4v8h-4v-8h4zm-2 2v4h2v-4h-2z" />
      </svg>
    ),
  },
  {
    label: 'Metro Pillars / Metro Portals',
    path: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-amber-500">
        <path d="M4 8h16v8H4V8zm2 2v4h12v-4H6zm2 2h8v2H8v-2z" />
      </svg>
    ),
  },
  {
    label: 'Airports / Railways',
    path: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-amber-500">
        <path d="M12 2L2 8v2h2l2 4-2 2v2h2l2-2 2 2 2-2h2v-2l-2-2 2-4h2V8L12 2zm0 2.5L18.5 8H5.5L12 4.5zM6 12l1.5-3h9L18 12H6z" />
      </svg>
    ),
  },
];

export default function HeaderPreLogin({ transparent = false, userName = null, onOpenLogin, onOpenSignup }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const navScrollRef = useRef(null);
  const logoImg = useLogo();

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const closeDropdowns = () => {
    setLocaleOpen(false);
    setLoginDropdownOpen(false);
  };

  const scroll = (direction) => {
    if (navScrollRef.current) {
      const scrollAmount = 300;
      const newPosition = direction === 'left' 
        ? Math.max(scrollPosition - scrollAmount, 0)
        : Math.min(scrollPosition + scrollAmount, navScrollRef.current.scrollWidth - navScrollRef.current.clientWidth);
      
      navScrollRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  const handleScroll = () => {
    if (navScrollRef.current) {
      setScrollPosition(navScrollRef.current.scrollLeft);
    }
  };

  return (
    <header
      className={`w-full ${
        transparent
          ? 'absolute top-0 left-0 right-0 z-20 bg-transparent'
          : 'bg-[#1a1a1a] relative z-10'
      }`}
    >
      <nav
        className={`w-full px-4 py-3 md:px-6 lg:px-8 ${
          transparent
            ? 'bg-black/30 backdrop-blur-sm'
            : 'bg-[#0d0d0d] shadow-lg'
        }`}
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            {logoImg ? (
              <img
                src={logoImg}
                alt="भारत Billboard"
                className="h-10 w-auto object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : null}
            <span className={logoImg ? 'hidden text-base md:text-lg font-bold text-white' : 'text-base md:text-lg font-bold text-white'}>
              <span className="text-green-500">भारत</span>
              <span className="text-yellow-400">Billboard</span>
            </span>
          </Link>

          {/* Desktop Nav with Scrolling */}
          <div className="hidden lg:flex items-center gap-1 flex-1 min-w-0">
            {/* Left Scroll Button */}
            <button
              type="button"
              onClick={() => scroll('left')}
              className="shrink-0 p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={scrollPosition === 0}
              aria-label="Scroll left"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Scrollable Nav Container */}
            <div
              ref={navScrollRef}
              onScroll={handleScroll}
              className="flex items-center gap-2 flex-1 overflow-x-auto scroll-smooth scrollbar-hide"
            >
              {navItems.map((item) => {
                const Comp = item.path.startsWith('/') ? Link : 'a';
                return (
                  <Comp
                    key={item.label}
                    to={item.path}
                    href={Comp === 'a' ? item.path : undefined}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/90 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-teal-800/80">
                      {item.icon}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </Comp>
                );
              })}
            </div>

            {/* Right Scroll Button */}
            <button
              type="button"
              onClick={() => scroll('right')}
              className="shrink-0 p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Scroll right"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Right Section - Desktop */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            {/* Locale Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setLocaleOpen(!localeOpen);
                  setLoginDropdownOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1a1a1a] text-white/90 text-xs md:text-sm font-medium hover:bg-white/10 transition-colors border border-white/10"
              >
                <span className="text-sm" aria-hidden>🇮🇳</span>
                <span className="hidden sm:inline">IN | ENG</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {localeOpen && (
                <div className="absolute right-0 top-full mt-2 py-2 w-56 rounded-lg bg-[#1a1a1a] border border-white/10 shadow-xl z-50">
                  <button
                    type="button"
                    className="w-full px-4 py-2.5 text-left text-sm text-white/90 hover:bg-white/10 transition-colors"
                    onClick={() => setLocaleOpen(false)}
                  >
                    India | English | INR
                  </button>
                  <button
                    type="button"
                    className="w-full px-4 py-2.5 text-left text-sm text-white/90 hover:bg-white/10 transition-colors"
                    onClick={() => setLocaleOpen(false)}
                  >
                    Other options
                  </button>
                </div>
              )}
            </div>

            {/* Login/User Section */}
            <div className="relative">
              {userName ? (
                <button
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/90 hover:bg-white/10 transition-colors"
                >
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white font-semibold text-xs md:text-sm">
                    {userName.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden sm:inline font-medium text-sm">Hi {userName}</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginDropdownOpen(!loginDropdownOpen);
                      setLocaleOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium text-xs md:text-sm hover:from-blue-600 hover:to-blue-700 transition-all shadow-md"
                  >
                    <span className="hidden sm:inline">Sign in</span>
                    <span className="sm:hidden">Sign in</span>
                    <svg
                      className={`w-4 h-4 transition-transform ${loginDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {loginDropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 py-1 w-56 rounded-lg bg-[#1a1a1a] border border-white/10 shadow-xl z-50">
                      <button
                        type="button"
                        className="w-full px-4 py-3 text-left text-sm text-white/90 hover:bg-white/10 transition-colors font-medium"
                        onClick={() => {
                          onOpenLogin?.();
                          setLoginDropdownOpen(false);
                        }}
                      >
                        Log in
                      </button>
                      <button
                        type="button"
                        className="w-full px-4 py-3 text-left text-sm text-white/90 hover:bg-white/10 transition-colors font-medium"
                        onClick={() => {
                          onOpenSignup?.();
                          setLoginDropdownOpen(false);
                        }}
                      >
                        Create account
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-white/90 hover:bg-white/10 transition-colors"
            aria-label="Toggle mobile menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 mt-3 pt-3">
            {/* Mobile Nav Items */}
            <div className="space-y-1 mb-4">
              {navItems.map((item) => {
                const Comp = item.path.startsWith('/') ? Link : 'a';
                return (
                  <Comp
                    key={item.label}
                    to={item.path}
                    href={Comp === 'a' ? item.path : undefined}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/90 hover:bg-white/10 transition-colors"
                    onClick={closeMobileMenu}
                  >
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-teal-800/80 shrink-0">
                      {item.icon}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </Comp>
                );
              })}
            </div>

            {/* Mobile CTA Section */}
            <div className="border-t border-white/10 pt-3 space-y-2">
              {!userName && (
                <>
                  <button
                    type="button"
                    className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium text-sm hover:from-blue-600 hover:to-blue-700 transition-all"
                    onClick={() => {
                      onOpenLogin?.();
                      closeMobileMenu();
                    }}
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 text-white font-medium text-sm hover:bg-white/20 transition-colors"
                    onClick={() => {
                      onOpenSignup?.();
                      closeMobileMenu();
                    }}
                  >
                    Create account
                  </button>
                </>
              )}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1a1a1a] text-white/90 text-sm font-medium hover:bg-white/10 transition-colors border border-white/10"
                onClick={() => {
                  setLocaleOpen(!localeOpen);
                  closeDropdowns();
                }}
              >
                <span className="text-base" aria-hidden>🇮🇳</span>
                <span>IN | ENG | INR</span>
              </button>
              {localeOpen && (
                <div className="space-y-1 rounded-lg bg-[#1a1a1a] border border-white/10 p-2">
                  <button
                    type="button"
                    className="w-full px-3 py-2 text-left text-sm text-white/90 hover:bg-white/10 rounded transition-colors"
                    onClick={() => setLocaleOpen(false)}
                  >
                    India | English | INR
                  </button>
                  <button
                    type="button"
                    className="w-full px-3 py-2 text-left text-sm text-white/90 hover:bg-white/10 rounded transition-colors"
                    onClick={() => setLocaleOpen(false)}
                  >
                    Other options
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
