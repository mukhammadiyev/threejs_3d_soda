import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Features() {
  const featureRefs = useRef([])

  useEffect(() => {
    featureRefs.current.forEach((item, i) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: i * 0.2,
          scrollTrigger: {
            trigger: '#features',
            start: 'top center',
            end: 'bottom center',
            toggleActions: 'play reverse play reverse',
          },
        }
      )
    })
  }, [])

  const features = [
    'Fresh Carbonation',
    'Recyclable Aluminum',
    'Original Taste Since 1886',
  ]

  return (
    <div
      id='features'
      className='w-full min-h-[48vh] md:h-screen relative flex items-center justify-center md:justify-end bg-transparent px-1 sm:px-2 md:px-0'
    >
      <div className='w-full md:w-2/3 space-y-2 md:space-y-3 text-center md:text-left rounded-2xl border border-white/10 bg-white/5 p-5 md:p-0 md:border-0 md:bg-transparent'>
        {features.map((text, i) => (
          <p
            key={i}
            ref={el => (featureRefs.current[i] = el)}
            className='text-3xl sm:text-4xl md:text-6xl lg:text-[80px] colaFont text-white opacity-0 leading-tight'
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}

export default Features
