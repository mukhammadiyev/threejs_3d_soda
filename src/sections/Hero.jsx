function Hero({ id = 'hero' }) {
	return (
		<div
			id={id}
			className='w-full min-h-[48vh] md:h-screen bg-transparent flex flex-col md:flex-row items-center justify-center gap-3 md:gap-24 lg:gap-40 px-2 md:px-8'
		>
			<h1 className='text-6xl sm:text-7xl md:text-[140px] lg:text-[190px] xl:text-[230px] capitalize colaFont leading-none text-center'>
				Feel
			</h1>
			<h1 className='text-6xl sm:text-7xl md:text-[140px] lg:text-[190px] xl:text-[230px] capitalize colaFont leading-none text-center'>
				Taste
			</h1>
		</div>
	)
}

export default Hero
