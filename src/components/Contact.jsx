import { useState, useRef, useEffect } from 'react'

const SERVICE_OPTIONS = [
  'Switchboard Upgrades',
  'Shed Wiring',
  'Power & Light Installs',
  'Test & Tag',
  'Smoke Alarms',
  'Renovations',
  'Maintenance',
  'New Builds',
  'Other',
]

const INITIAL = { name: '', phone: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState(INITIAL)
  const [status, setStatus] = useState('idle')
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('opacity-100', 'translate-y-0')
          el.classList.remove('opacity-0', 'translate-y-6')
          observer.disconnect()
        }
      },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  function validate() {
    const e = { name: '', phone: '', service: '', message: '' }
    if (!form.name.trim()) e.name = 'Required.'
    if (!form.phone.trim()) e.phone = 'Required.'
    if (!form.service) e.service = 'Required.'
    if (!form.message.trim()) e.message = 'Required.'
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(err => ({ ...err, [name]: '' }))
  }

  function handleBlur(e) {
    const { name } = e.target
    const v = validate()
    if (v[name]) setErrors(err => ({ ...err, [name]: v[name] }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const v = validate()
    if (Object.values(v).some(Boolean)) {
      setErrors(v)
      const first = Object.keys(v).find(k => v[k])
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    setStatus('loading')
    await new Promise(r => setTimeout(r, 1200))
    setStatus('success')
    setForm(INITIAL)
  }

  const inputCls = 'w-full bg-gray-50 border border-gray-200 focus:border-yellow-400 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 text-sm outline-none transition-colors duration-200 focus:ring-2 focus:ring-yellow-400/25'

  return (
    <section id="contact" className="py-20 lg:py-28" style={{ backgroundColor: '#FFFBF0' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-['Poppins'] font-bold text-3xl sm:text-4xl text-gray-900 mb-3">Get a Free Quote</h2>
          <p className="text-gray-500">Call us directly or fill in the form — we'll get back to you fast.</p>
        </div>

        <div ref={ref} className="grid lg:grid-cols-5 gap-8 opacity-0 translate-y-6 transition-all duration-700 ease-out">
          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <a
              href="tel:+61427292486"
              className="group flex gap-4 items-center bg-gray-900 hover:bg-gray-800 rounded-2xl p-5 transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
              aria-label="Call +61 427 292 486"
            >
              <div className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F5B800' }}>
                <svg className="w-5 h-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2 6.5A2.5 2.5 0 014.5 4h.586a1 1 0 01.707.293l2.414 2.414a1 1 0 010 1.414L6.793 9.535a.5.5 0 00-.085.55 11.03 11.03 0 005.207 5.207.5.5 0 00.55-.085l1.414-1.414a1 1 0 011.414 0L17.707 16.2a1 1 0 01.293.707V17.5A2.5 2.5 0 0115.5 20C8.044 20 2 13.956 2 6.5z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-400 text-xs font-['Poppins'] font-medium uppercase tracking-wider mb-0.5">Call Us</p>
                <p className="text-white font-['Poppins'] font-bold text-lg">+61 427 292 486</p>
                <p className="text-gray-400 text-xs">Tap to call</p>
              </div>
            </a>

            <a
              href="mailto:amazeelectrical@gmail.com"
              className="flex gap-4 items-center bg-white border border-gray-200 hover:border-yellow-400 rounded-2xl p-5 transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
            >
              <div className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F5B800' }}>
                <svg className="w-5 h-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-gray-400 text-xs font-['Poppins'] font-medium uppercase tracking-wider mb-0.5">Email</p>
                <p className="text-gray-800 font-['Poppins'] font-semibold text-sm truncate">amazeelectrical@gmail.com</p>
              </div>
            </a>

            <div className="flex gap-4 items-center bg-white border border-gray-200 rounded-2xl p-5">
              <div className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F5B800' }}>
                <svg className="w-5 h-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-400 text-xs font-['Poppins'] font-medium uppercase tracking-wider mb-0.5">Licence No.</p>
                <p className="text-gray-800 font-['Poppins'] font-bold text-lg">83935</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#F5B800' }}>
                  <svg className="w-8 h-8 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-['Poppins'] font-bold text-gray-900 text-xl mb-2">Message Sent!</h3>
                <p className="text-gray-500">We'll be in touch shortly.</p>
                <button onClick={() => setStatus('idle')} className="mt-5 text-sm font-['Poppins'] font-semibold text-gray-600 hover:text-gray-900 cursor-pointer focus:outline-none focus:underline transition-colors duration-200">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Enquiry form">
                <h3 className="font-['Poppins'] font-bold text-gray-900 text-xl mb-6">Send an Enquiry</h3>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="f-name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Name <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input id="f-name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} onBlur={handleBlur} required aria-required="true" aria-invalid={!!errors.name} placeholder="Your full name" className={inputCls} />
                    {errors.name && <p role="alert" className="mt-1 text-xs text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="f-phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Phone <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input id="f-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} onBlur={handleBlur} required aria-required="true" aria-invalid={!!errors.phone} placeholder="04XX XXX XXX" className={inputCls} />
                    {errors.phone && <p role="alert" className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="f-service" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Service <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <select id="f-service" name="service" value={form.service} onChange={handleChange} required aria-required="true" aria-invalid={!!errors.service} className={`${inputCls} cursor-pointer`}>
                      <option value="">Select a service…</option>
                      {SERVICE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.service && <p role="alert" className="mt-1 text-xs text-red-500">{errors.service}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="f-message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Message <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <textarea id="f-message" name="message" rows={4} value={form.message} onChange={handleChange} onBlur={handleBlur} required aria-required="true" aria-invalid={!!errors.message} placeholder="Describe the work needed…" className={`${inputCls} resize-none`} />
                    {errors.message && <p role="alert" className="mt-1 text-xs text-red-500">{errors.message}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full font-['Poppins'] font-bold text-gray-900 text-base py-3.5 rounded-full transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 flex items-center justify-center gap-2"
                      style={{ backgroundColor: '#F5B800' }}
                      onMouseEnter={e => { if (!e.currentTarget.disabled) e.currentTarget.style.backgroundColor = '#E0A800' }}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = '#F5B800'}
                    >
                      {status === 'loading' ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending…
                        </>
                      ) : 'Send Enquiry'}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
