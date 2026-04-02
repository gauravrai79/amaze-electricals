import { useEffect, useRef } from 'react'

const categories = [
  {
    label: 'Installations & Builds',
    headline: 'Power for every space',
    services: ['Switchboard Upgrades', 'Power & Light Installs', 'Shed Wiring', 'New Builds'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    label: 'Safety & Compliance',
    headline: 'Stay safe, stay legal',
    services: ['Smoke Alarms', 'Test & Tag', 'Switchboard Safety Checks', 'Compliance Certificates'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    label: 'Repairs & Renovations',
    headline: 'Fix it right, first time',
    services: ['Fault Finding & Repairs', 'Renovations', 'Maintenance', 'Lighting Upgrades'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.77 3.77z" />
      </svg>
    ),
  },
]

function CategoryCard({ cat, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add('opacity-100', 'translate-y-0')
            el.classList.remove('opacity-0', 'translate-y-5')
          }, index * 100)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [index])

  return (
    <div
      ref={ref}
      className="group relative bg-white border border-gray-100 rounded-3xl p-8 shadow-md hover:shadow-xl opacity-0 translate-y-5 transition-all duration-500 ease-out flex flex-col gap-6 overflow-hidden"
    >
      {/* Subtle yellow corner accent */}
      <div
        className="absolute top-0 right-0 w-28 h-28 rounded-bl-full opacity-20 group-hover:opacity-30 transition-opacity duration-300"
        style={{ backgroundColor: '#F5B800' }}
        aria-hidden="true"
      />

      {/* Icon + label */}
      <div className="flex items-center gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: '#F5B800' }}
        >
          <div className="w-7 h-7 text-gray-900">{cat.icon}</div>
        </div>
        <div>
          <p className="text-gray-400 text-xs font-['Poppins'] font-semibold uppercase tracking-widest mb-0.5">{cat.label}</p>
          <h3 className="font-['Poppins'] font-bold text-gray-900 text-lg leading-tight">{cat.headline}</h3>
        </div>
      </div>

      {/* Service list */}
      <ul className="flex flex-col gap-2.5">
        {cat.services.map(s => (
          <li key={s} className="flex items-center gap-3 text-gray-600 text-sm">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: '#F5B800' }}
              aria-hidden="true"
            />
            {s}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#contact"
        className="mt-auto inline-flex items-center gap-1.5 text-gray-900 font-['Poppins'] font-semibold text-sm group-hover:gap-2.5 transition-all duration-200 focus:outline-none focus:underline"
      >
        Book a Service
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-['Poppins'] font-semibold uppercase tracking-widest mb-2" style={{ color: '#F5B800' }}>
              What We Do
            </p>
            <h2 className="font-['Poppins'] font-bold text-3xl sm:text-4xl text-gray-900">
              Electrical Services
            </h2>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-['Poppins'] font-semibold text-sm px-5 py-2.5 rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
          >
            Get a Free Quote
          </a>
        </div>

        {/* 3-column category cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.label} cat={cat} index={i} />
          ))}
        </div>

        {/* Bottom tag strip — all 8 individual services as compact pills */}
        <div className="mt-10 flex flex-wrap gap-2 justify-center">
          {[
            'Switchboard Upgrades','Power & Light Installs','Shed Wiring',
            'New Builds','Smoke Alarms','Test & Tag','Renovations','Maintenance',
          ].map(s => (
            <span
              key={s}
              className="text-xs font-['Poppins'] font-medium text-gray-500 border border-gray-200 rounded-full px-4 py-1.5 bg-gray-50"
            >
              {s}
            </span>
          ))}
        </div>

      </div>
    </section>
  )
}
