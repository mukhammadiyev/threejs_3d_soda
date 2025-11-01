// App.jsx
import {  useRef, useState } from 'react'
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
	const isScrolling = useRef(false)
	const touchStartY = useRef(0)

	const sections = [
		<Hero key="hero" />,
		<About key="about" />,
		<Features key="features" />,
		<Contact key="contact" />,
	]

	const totalPages = sections.length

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

	return (
		<div
			className="w-full h-screen bg-black text-white overflow-hidden relative"
			onWheel={handleScroll}
			onTouchStart={handleTouchStart}
			onTouchEnd={handleTouchEnd}
		>

			<Navbar setPage={setPage} />
			<AnimatedScene page={page} />

			{/* Slide pages */}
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
		</div>
	)
}

export default App
