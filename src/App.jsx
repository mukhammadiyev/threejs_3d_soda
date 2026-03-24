// App.jsx
import { useEffect, useRef, useState } from 'react'
import AnimatedScene from './components/AnimatedScene'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Features from './sections/Features'
import Contact from './sections/Contact'
import { AnimatePresence, motion } from 'framer-motion'

const variants = {
	initial: { opacity: 0, y: 50 },
	animate: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.7, ease: 'easeInOut' },
	},
	exit: { opacity: 0, y: -50 },
}

function App() {
	const [page, setPage] = useState(0)
	const [isMobile, setIsMobile] = useState(false)
	const isScrolling = useRef(false)
	const touchStartY = useRef(0)

	const sections = [
		<Hero key="hero" />,
		<About key="about" />,
		<Features key="features" />,
		<Contact key="contact" />,
	]

	const totalPages = sections.length
	const sectionIds = ['hero', 'about', 'features', 'contact']

	useEffect(() => {
		const mediaQuery = window.matchMedia('(max-width: 768px)')
		const updateMobileState = () => setIsMobile(mediaQuery.matches)

		updateMobileState()
		mediaQuery.addEventListener('change', updateMobileState)

		return () => {
			mediaQuery.removeEventListener('change', updateMobileState)
		}
	}, [])

	// Wheel scrolling
	const handleScroll = e => {
		if (isScrolling.current) return

		if (e.deltaY > 0 && page < totalPages - 1) {
			setPage(prev => prev + 1)
		} else if (e.deltaY < 0 && page > 0) {
			setPage(prev => prev - 1)
		}

		isScrolling.current = true
		setTimeout(() => {
			isScrolling.current = false
		}, 800)
	}

	// Touch scrolling
	const handleTouchStart = e => {
		touchStartY.current = e.touches[0].clientY
	}

	const handleTouchEnd = e => {
		const deltaY = touchStartY.current - e.changedTouches[0].clientY
		if (Math.abs(deltaY) < 40) return

		if (deltaY > 0 && page < totalPages - 1) setPage(p => p + 1)
		if (deltaY < 0 && page > 0) setPage(p => p - 1)
	}

	const handleNavigate = nextPage => {
		setPage(nextPage)

		if (!isMobile) return

		const targetId = sectionIds[nextPage]
		const targetEl = document.getElementById(targetId)
		if (!targetEl) return

		const navOffset = 88
		const top = targetEl.getBoundingClientRect().top + window.scrollY - navOffset
		window.scrollTo({ top, behavior: 'smooth' })
	}

	return (
		<div
			className={`w-full bg-black text-white relative ${isMobile ? 'min-h-screen overflow-y-auto' : 'h-screen overflow-hidden'}`}
			onWheel={isMobile ? undefined : handleScroll}
			onTouchStart={isMobile ? undefined : handleTouchStart}
			onTouchEnd={isMobile ? undefined : handleTouchEnd}
		>

			<Navbar setPage={setPage} onNavigate={handleNavigate} />
			{!isMobile && <AnimatedScene page={page} />}

			{isMobile ? (
				<div className="pt-20 pb-10">
					<div className="mx-auto max-w-md px-4 space-y-6">
						<Hero />
						<div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm py-4 shadow-[0_0_30px_rgba(255,0,0,0.1)]">
							<AnimatedScene page={0} mobileInline />
						</div>
						<About />
						<Features />
						<Contact />
					</div>
				</div>
			) : (
				<AnimatePresence mode="wait">
					<motion.div
						key={page}
						className="absolute inset-0 flex items-center justify-center"
						variants={variants}
						initial="initial"
						animate="animate"
						exit="exit"
					>
						{sections[page]}
					</motion.div>
				</AnimatePresence>
			)}
		</div>
	)
}

export default App
