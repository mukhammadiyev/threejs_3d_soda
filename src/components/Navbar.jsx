function Navbar({ setPage }) {
	return (
		<nav className='z-10 w-full bg-gray-950 fixed top-0 left-0 flex items-center justify-center'>
			<div className='w-full container flex items-center justify-between px-5 xl:px-20 py-5  '>
				<h1 className='text-2xl font-sans '>Soda 3D</h1>

				<ul className='flex gap-5 text-xl'>
					<li>
						<button onClick={()=>{setPage(0)}}>Home</button>
					</li>
					<li>
						<button onClick={()=>{setPage(1)}}>About</button>
					</li>
					<li>
						<button onClick={()=>{setPage(2)}}>Blog</button>
					</li>
					<li>
						<button onClick={()=>{setPage(3)}}>Contact</button>
					</li>
				</ul>
			</div>
		</nav>
	)
}

export default Navbar
