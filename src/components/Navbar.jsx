import { useState } from 'react'

function Navbar({ setPage, onNavigate }) {
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const navItems = [
		{ label: 'Home', page: 0 },
		{ label: 'About', page: 1 },
		{ label: 'Blog', page: 2 },
		{ label: 'Contact', page: 3 },
	]

	const handleNavClick = page => {
		if (onNavigate) {
			onNavigate(page)
		} else {
			setPage(page)
		}
		setIsMenuOpen(false)
	}

	return (
		<nav className='z-20 w-full bg-gray-950/95 backdrop-blur-sm fixed top-0 left-0 flex items-center justify-center border-b border-white/10'>
			<div className='w-full container flex items-center justify-between px-4 md:px-6 xl:px-20 py-4'>
				<h1 className='text-xl md:text-2xl font-sans'>Soda 3D</h1>

				<button
					className='md:hidden inline-flex items-center justify-center p-2 rounded-md border border-white/20'
					onClick={() => setIsMenuOpen(prev => !prev)}
					aria-label='Toggle navigation'
				>
					☰
				</button>

				<ul className='hidden md:flex gap-5 text-base lg:text-xl'>
					{navItems.map(item => (
						<li key={item.label}>
							<button onClick={() => handleNavClick(item.page)}>{item.label}</button>
						</li>
					))}
				</ul>
			</div>

			{isMenuOpen && (
				<div className='absolute top-full left-0 w-full bg-gray-950/95 border-b border-white/10 md:hidden'>
					<ul className='px-4 py-3 space-y-2'>
						{navItems.map(item => (
							<li key={item.label}>
								<button
									className='w-full text-left py-2 text-base'
									onClick={() => handleNavClick(item.page)}
								>
									{item.label}
								</button>
							</li>
						))}
					</ul>
				</div>
			)}
		</nav>
	)
}

export default Navbar
