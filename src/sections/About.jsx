function About({id = 'about'}) {
	return (
		<div id={id} className='w-full min-h-[48vh] md:h-screen bg-transparent flex items-center justify-start px-1 sm:px-2 md:px-16 lg:px-[160px]'>
			<h1 className='text-base sm:text-lg md:text-2xl font-bold max-w-2xl leading-snug rounded-2xl border border-white/10 bg-white/5 p-5 md:p-0 md:border-0 md:bg-transparent'>
				Soda 3D is a cutting-edge web application that leverages the power of
				3D modeling and interactive graphics to provide users with an immersive
				experience. Our platform allows users to explore, customize, and
				visualize 3D models in real-time, making it perfect for designers,
				educators, and enthusiasts alike.
			</h1>
		</div>
	)
}

export default About