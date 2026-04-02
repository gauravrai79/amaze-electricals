import { useEffect, useRef } from 'react'

const points = [
  {
    title: '100% Satisfaction Guaranteed',
    description: 'Every job is backed by our workmanship guarantee. If it\'s not right, we\'ll fix it — no questions asked.',
  },
  {
    title: 'Fully Licensed & Locally Trusted',
    description: 'Licensed (Lic. 83935), fully insured, and proudly serving the local community with honesty and expertise.',
  },
  {
    title: 'Fast Response, 7 Days a Week',
    description: 'We pick up the phone and show up on time. Prompt, reliable service when you need it most.',
  },
]

export default function WhyChooseUs() {
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    const els = [leftRef.current, rightRef.current]
    els.forEach((el, i) => {
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.add('opacity-100', 'translate-y-0')
              el.classList.remove('opacity-0', 'translate-y-6')
            }, i * 150)
            observer.disconnect()
          }
        },
        { threshold: 0.1 }
      )
      observer.observe(el)
    })
  }, [])

  return (
    <section id="why-us" className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: text content */}
          <div
            ref={leftRef}
            className="opacity-0 translate-y-6 transition-all duration-700 ease-out"
          >
            <h2 className="font-['Poppins'] font-extrabold text-3xl sm:text-4xl text-gray-900 leading-tight mb-4">
              Why Homeowners<br />Choose Us
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              We show up on time, do the job properly, and leave your home clean. No shortcuts, no surprises on the bill.
            </p>

            <ul className="flex flex-col gap-4 mb-10">
              {points.map((point, i) => (
                <li key={i} className="flex gap-3">
                  <span
                    className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                    style={{ backgroundColor: '#F5B800' }}
                    aria-hidden="true"
                  >
                    <svg className="w-3 h-3 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-['Poppins'] font-semibold text-gray-800 text-sm">{point.title}</p>
                    <p className="text-gray-500 text-sm mt-0.5">{point.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-['Poppins'] font-bold text-gray-900 text-sm px-6 py-3 rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
              style={{ backgroundColor: '#F5B800' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#E0A800'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#F5B800'}
            >
              Get a Free Quote
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right: photo with yellow circle background */}
          <div
            ref={rightRef}
            className="relative flex justify-center opacity-0 translate-y-6 transition-all duration-700 ease-out"
          >
            {/* Big yellow circle bg */}
            <div
              className="absolute w-80 h-80 lg:w-96 lg:h-96 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ backgroundColor: '#F5B800' }}
              aria-hidden="true"
            />

            {/* Photo */}
            <div className="relative z-10 w-64 lg:w-80">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&auto=format&fit=crop&crop=center"
                alt="Electrician at work"
                className="w-full object-cover rounded-2xl shadow-xl"
                style={{ aspectRatio: '3/4' }}
                loading="lazy"
                width={400}
                height={533}
              />
            </div>

            {/* Floating licence badge */}
            <div className="absolute bottom-4 -left-4 lg:bottom-8 lg:-left-8 z-20 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#F5B800' }}>
                <svg className="w-5 h-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="font-['Poppins'] font-bold text-gray-900 text-sm">Lic. 83935</p>
                <p className="text-gray-500 text-xs">Licensed &amp; Insured</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
