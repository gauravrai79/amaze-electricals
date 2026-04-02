const services = [
  'Switchboard Upgrades',
  'Shed Wiring',
  'Power & Light Installs',
  'Test & Tag',
  'Smoke Alarms',
  'Renovations',
  'Maintenance',
  'New Builds',
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1A1A2E' }} className="text-white">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: '#F5B800' }} aria-hidden="true">
                <svg className="w-4 h-4 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-['Poppins'] font-bold text-white text-lg">Amaze Electrical</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Licensed electrical contractor providing reliable services to homes and businesses.
            </p>
            <p className="text-gray-500 text-xs">Lic. 83935</p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-['Poppins'] font-semibold text-white text-sm uppercase tracking-wider mb-5">Services</h3>
            <ul className="flex flex-col gap-2.5">
              {services.slice(0, 4).map(s => (
                <li key={s}>
                  <a href="#services" className="text-gray-400 hover:text-yellow-400 text-sm transition-colors duration-200 focus:outline-none focus:underline">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-['Poppins'] font-semibold text-white text-sm uppercase tracking-wider mb-5 sm:mt-0 mt-0 lg:mt-8">&#8203;</h3>
            <ul className="flex flex-col gap-2.5 lg:mt-0">
              {services.slice(4).map(s => (
                <li key={s}>
                  <a href="#services" className="text-gray-400 hover:text-yellow-400 text-sm transition-colors duration-200 focus:outline-none focus:underline">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-['Poppins'] font-semibold text-white text-sm uppercase tracking-wider mb-5">Contact</h3>
            <ul className="flex flex-col gap-3 mb-6">
              <li>
                <a href="tel:+61427292486" className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 text-sm transition-colors duration-200 focus:outline-none focus:underline" aria-label="Call +61 427 292 486">
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 6.5A2.5 2.5 0 014.5 4h.586a1 1 0 01.707.293l2.414 2.414a1 1 0 010 1.414L6.793 9.535a.5.5 0 00-.085.55 11.03 11.03 0 005.207 5.207.5.5 0 00.55-.085l1.414-1.414a1 1 0 011.414 0L17.707 16.2a1 1 0 01.293.707V17.5A2.5 2.5 0 0115.5 20C8.044 20 2 13.956 2 6.5z" />
                  </svg>
                  +61 427 292 486
                </a>
              </li>
              <li>
                <a href="mailto:amazeelectrical@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 text-sm transition-colors duration-200 focus:outline-none focus:underline break-all">
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  amazeelectrical@gmail.com
                </a>
              </li>
            </ul>
            <a
              href="tel:+61427292486"
              className="inline-flex items-center gap-2 font-['Poppins'] font-bold text-gray-900 text-sm px-5 py-2.5 rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-gray-900"
              style={{ backgroundColor: '#F5B800' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#E0A800'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#F5B800'}
              aria-label="Call us now"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2 6.5A2.5 2.5 0 014.5 4h.586a1 1 0 01.707.293l2.414 2.414a1 1 0 010 1.414L6.793 9.535a.5.5 0 00-.085.55 11.03 11.03 0 005.207 5.207.5.5 0 00.55-.085l1.414-1.414a1 1 0 011.414 0L17.707 16.2a1 1 0 01.293.707V17.5A2.5 2.5 0 0115.5 20C8.044 20 2 13.956 2 6.5z" />
              </svg>
              Call Now
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-xs">© {new Date().getFullYear()} Amaze Electrical. All rights reserved.</p>
          <p className="text-gray-600 text-xs">Licensed Electrical Contractor — Lic. 83935</p>
        </div>
      </div>
    </footer>
  )
}
