import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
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

export default function AnimatedScene({ page }) {
	const bottleRef = useRef()

	useEffect(() => {
		if (!bottleRef.current) return

		const { top, left } = positions[page] || positions[0]

		gsap.to(bottleRef.current, {
			top,
			left,
			transform: 'translate(-50%, -50%)',
			duration: 1,
			ease: 'power3.out',
		})
	}, [page])

	return (
		<div
			ref={bottleRef}
			className='fixed w-[300px] h-[500px] top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 bg-transparent'
		>
			<Canvas
				className='pointer-events-auto'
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
