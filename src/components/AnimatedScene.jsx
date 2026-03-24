import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import Model from './Model'

const positions = [
	{ top: '50%', left: '50%' }, // HERO
	{ top: '50%', left: '70%' }, // ABOUT
	{ top: '50%', left: '20%' }, // FEATURES
	{ top: '50%', left: '50%' }, // CONTACT
]

function RotatableModel({ page }) {
	const modelRef = useRef()
	const baseRotation = useRef(page * Math.PI * 3)
	const isUserInteracting = useRef(false)

	useEffect(() => {
		if (!modelRef.current) return

		// Only animate if user is not interacting
		if (!isUserInteracting.current) {
			gsap.to(modelRef.current.rotation, {
				y: page * Math.PI * 3,
				duration: 1.3,
				ease: 'power3.out',
			})
		}

		baseRotation.current = page * Math.PI * 3
	}, [page])

	return (
		<group ref={modelRef} rotation={[0, Math.PI, 0]}>
			<Model />
		</group>
	)
}

export default function AnimatedScene({ page, mobileInline = false }) {
	const bottleRef = useRef()
	const [isMobile, setIsMobile] = useState(false)

	useEffect(() => {
		const mediaQuery = window.matchMedia('(max-width: 768px)')
		const updateMobileState = () => setIsMobile(mediaQuery.matches)

		updateMobileState()
		mediaQuery.addEventListener('change', updateMobileState)

		return () => {
			mediaQuery.removeEventListener('change', updateMobileState)
		}
	}, [])

	useEffect(() => {
		if (!bottleRef.current) return

		if (mobileInline) return

		if (isMobile) {
			gsap.to(bottleRef.current, {
				top: 'auto',
				left: '50%',
				bottom: '24px',
				transform: 'translateX(-50%)',
				duration: 0.6,
				ease: 'power2.out',
			})
			return
		}

		const { top, left } = positions[page] || positions[0]

		gsap.to(bottleRef.current, {
			top,
			left,
			transform: 'translate(-50%, -50%)',
			duration: 1,
			ease: 'power3.out',
		})
	}, [page, isMobile, mobileInline])

	if (mobileInline) {
		return (
			<div className='relative w-[190px] h-[280px] bg-transparent mx-auto'>
				<Canvas className='pointer-events-auto touch-none' camera={{ fov: 45, position: [-3, 0, 1] }}>
					<ambientLight intensity={2} />
					<directionalLight position={[2, 4, 2]} intensity={1} />
					<RotatableModel page={0} />
					<OrbitControls
						enableZoom={false}
						enablePan={false}
						enableRotate={true}
						rotateSpeed={0.9}
						enableDamping={true}
						dampingFactor={0.08}
						target={[0, 0, 0]}
					/>
				</Canvas>
			</div>
		)
	}

	return (
		<div
			ref={bottleRef}
			className={`fixed bg-transparent z-10 ${
				isMobile
					? 'w-[170px] h-[260px] left-1/2 bottom-6 -translate-x-1/2'
					: 'w-[300px] h-[500px] top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2'
			}`}
		>
			<Canvas
				className={isMobile ? 'pointer-events-none' : 'pointer-events-auto'}
				camera={{ fov: 45, position: [-3, 0, 1] }}
			>
				<ambientLight intensity={2} />
				<directionalLight position={[2, 4, 2]} intensity={1} />

				<RotatableModel page={page} />
				<OrbitControls
					enableZoom={false}
					enablePan={false}
					enableRotate={true}
					rotateSpeed={1}
					enableDamping={true}
					dampingFactor={0.08}
					target={[0, 0, 0]}
				/>
			</Canvas>
		</div>
	)
}
