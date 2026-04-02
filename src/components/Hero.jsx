const PHONE = '+61 427 292 486'
const PHONE_HREF = 'tel:+61427292486'

export default function Hero() {
  return (
    <>
      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: '#F5B800' }} aria-hidden="true">
              <svg className="w-4 h-4 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-['Poppins'] font-bold text-gray-900 text-lg">Amaze Electrical</span>
          </div>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            <a href="#services" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-150 focus:outline-none focus:underline">Services</a>
            <a href="#why-us" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-150 focus:outline-none focus:underline">Why Us</a>
            <a href="#contact" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-150 focus:outline-none focus:underline">Contact</a>
          </nav>

          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-1.5 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-['Poppins'] font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
            aria-label={`Call ${PHONE}`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2 6.5A2.5 2.5 0 014.5 4h.586a1 1 0 01.707.293l2.414 2.414a1 1 0 010 1.414L6.793 9.535a.5.5 0 00-.085.55 11.03 11.03 0 005.207 5.207.5.5 0 00.55-.085l1.414-1.414a1 1 0 011.414 0L17.707 16.2a1 1 0 01.293.707V17.5A2.5 2.5 0 0115.5 20C8.044 20 2 13.956 2 6.5z" />
            </svg>
            &nbsp;{PHONE}
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: '#F5B800', minHeight: '620px' }}
        aria-label="Hero"
      >
        {/* Left text content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 flex items-center" style={{ minHeight: '580px' }}>
          <div className="w-full lg:w-[52%] py-16">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-black/10 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-gray-900" aria-hidden="true" />
              <span className="text-gray-900 text-xs font-['Poppins'] font-bold tracking-wider uppercase">Get a Quote</span>
            </div>

            <h1 className="font-['Poppins'] font-extrabold text-gray-900 leading-[1.1] mb-5" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
              Powering Homes<br />
              with Safety &amp;<br />
              Reliability
            </h1>

            <p className="text-gray-800 text-base sm:text-lg leading-relaxed mb-8 max-w-sm">
              Certified electrician who prioritises safety and delivers a fast, professional service. We help you keep your home moving safely.
            </p>

            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2.5 bg-gray-900 hover:bg-gray-700 text-white font-['Poppins'] font-bold text-base px-8 py-4 rounded-full transition-colors duration-200 shadow-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
              style={{ focusRingOffsetColor: '#F5B800' }}
              aria-label={`Book a service — call ${PHONE}`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2 6.5A2.5 2.5 0 014.5 4h.586a1 1 0 01.707.293l2.414 2.414a1 1 0 010 1.414L6.793 9.535a.5.5 0 00-.085.55 11.03 11.03 0 005.207 5.207.5.5 0 00.55-.085l1.414-1.414a1 1 0 011.414 0L17.707 16.2a1 1 0 01.293.707V17.5A2.5 2.5 0 0115.5 20C8.044 20 2 13.956 2 6.5z" />
              </svg>
              Book a Service
            </a>
          </div>
        </div>

        {/* ── Electrician photo — absolutely fills the right half, bleeds top to bottom ── */}
        <div
          className="absolute top-0 bottom-0 right-0 hidden lg:block"
          style={{ width: '48%' }}
          aria-hidden="true"
        >
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&q=90&auto=format&fit=crop&crop=center"
            alt=""
            className="w-full h-full object-cover object-top"
            style={{ mixBlendMode: 'multiply' }}
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {/* ── Wave divider — white arch rising from the bottom ── */}
        <div className="absolute bottom-0 left-0 right-0 z-20" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 130"
            preserveAspectRatio="none"
            className="w-full block"
            style={{ display: 'block', height: '130px' }}
          >
            <path
              fill="#ffffff"
              d="M0,130 L0,90 C180,130 360,130 540,100 C720,70 900,20 1080,10 C1260,0 1350,30 1440,60 L1440,130 Z"
            />
          </svg>
        </div>
      </section>
    </>
  )
}
