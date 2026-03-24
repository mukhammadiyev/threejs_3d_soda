// sections/Contact.jsx
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Contact() {
  const leftRef = useRef(null)
  const formRef = useRef(null)
  const submitRef = useRef(null)
  const bubbleWrapRef = useRef(null)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    // entrance animation when component mounts (page becomes active)
    const tl = gsap.timeline()
    tl.fromTo(
      leftRef.current,
      { x: -60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
    )
      .fromTo(
        formRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '<'
      )
      .fromTo(
        bubbleWrapRef.current,
        { scale: 0.96, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '<0.1'
      )

    return () => {
      tl.kill()
    }
  }, [])

  // Simple bubble-rise effect after sending
  const playBubbles = () => {
    const wrapper = bubbleWrapRef.current
    if (!wrapper) return

    // create 8 small bubbles
    const bubbles = []
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('div')
      el.className =
        'absolute rounded-full bg-white/80' // style via tailwind classes for base
      // random size and starting x
      const size = 8 + Math.round(Math.random() * 18)
      el.style.width = `${size}px`
      el.style.height = `${size}px`
      el.style.left = `${20 + Math.random() * 60}%`
      el.style.bottom = '10px'
      el.style.opacity = '0.95'
      el.style.pointerEvents = 'none'
      wrapper.appendChild(el)
      bubbles.push(el)
    }

    bubbles.forEach((b, i) => {
      gsap.to(b, {
        y: -180 - Math.random() * 80,
        x: (Math.random() - 0.5) * 40,
        scale: 0.6 + Math.random() * 0.8,
        opacity: 0,
        duration: 1.2 + Math.random() * 0.6,
        ease: 'power1.out',
        onComplete: () => b.remove(),
        delay: i * 0.05,
      })
    })
  }

  // Replace this function with EmailJS/Formspree as you like.
  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Example: send to your backend or 3rd party endpoint.
      // This is a placeholder that simulates a network request.
      await new Promise(resolve => setTimeout(resolve, 900))

      // If you use EmailJS uncomment example below and configure:
      // import emailjs from '@emailjs/browser'
      // await emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', e.currentTarget, 'USER_ID')

      setSent(true)
      playBubbles()
      gsap.fromTo(
        submitRef.current,
        { scale: 1 },
        { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.out' }
      )
      e.currentTarget.reset()
    } catch (err) {
      setError('Could not send message. Try again later.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="contact"
      className="w-full min-h-[72vh] md:h-screen relative flex items-center justify-center bg-[#030303] text-white overflow-hidden py-6 md:py-0 rounded-2xl border border-white/10"
    >
      {/* background vignette / subtle fog */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.02) 0%, rgba(0,0,0,0.8) 60%)',
          mixBlendMode: 'screen',
        }}
      />

      <div className="max-w-6xl w-full px-4 sm:px-6 mx-auto relative z-50">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* LEFT: marketing text */}
          <div className="md:col-span-4 w-full">
            <div ref={leftRef} className="space-y-3 w-full">
              <h3 className="text-sm tracking-widest text-[#DCCA87]">CONTACT</h3>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Got something to ask? 
              </h2>
							<h2 className='text-3xl md:text-5xl font-bold leading-tight'><span className="text-[#E41A1A]">Let&apos;s fizz it out!</span></h2>
              <p className="text-gray-300 max-w-md">
                Drop us a message and we’ll get back to you. Whether it’s a collaboration,
                media request, or just to say hi — we love hearing from you.
              </p>
            </div>
          </div>

          {/* CENTER: invisible area for your fixed 3D can (AnimatedScene sits above page) */}
          <div className="hidden md:flex md:col-span-4 items-center justify-center pointer-events-none">
            {/* empty placeholder so layout centers correctly. The 3D can is the fixed overlay */}
            <div className="w-72 h-72 rounded-lg bg-transparent" />
          </div>

          {/* RIGHT: form */}
          <div className="md:col-span-4">
            <div
              ref={formRef}
              className="bg-white/5 backdrop-blur-md w-full rounded-xl p-5 md:p-8 shadow-lg border border-white/5"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    name="name"
                    required
                    className="flex-1 bg-transparent border border-white/10 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#E41A1A] placeholder:text-gray-400"
                    placeholder="Your name"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full sm:w-40 bg-transparent border border-white/10 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#E41A1A] placeholder:text-gray-400"
                    placeholder="Email"
                  />
                </div>

                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full bg-transparent border border-white/10 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#E41A1A] placeholder:text-gray-400 resize-none"
                  placeholder="Write your message..."
                />

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                  <div className="text-sm text-gray-300">
                    {sent ? (
                      <span className="text-green-400">Message sent — thanks!</span>
                    ) : (
                      <span>We'll reply within 1-2 business days.</span>
                    )}
                    {error && <div className="text-xs text-rose-400 mt-1">{error}</div>}
                  </div>

                  <div className="relative">
                    {/* bubble wrapper (absolute) */}
                    <div
                      ref={bubbleWrapRef}
                      className="absolute -inset-x-8 -bottom-20 pointer-events-none"
                      aria-hidden
                    />

                    <button
                      ref={submitRef}
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-3 bg-[#E41A1A] hover:bg-[#c91919] active:scale-95 transition-transform text-white font-medium px-5 py-2 rounded-md shadow"
                    >
                      {loading ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
