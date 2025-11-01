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
      className='w-full h-screen relative flex items-center justify-end bg-transparent'
    >
      <div className='w-2/3 space-y-2'>
        {features.map((text, i) => (
          <p
            key={i}
            ref={el => (featureRefs.current[i] = el)}
            className='text-[80px] colaFont text-white opacity-0'
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}

export default Features
