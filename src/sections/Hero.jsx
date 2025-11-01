function Hero({ id = 'hero' }) {
	return (
		<div id={id} className='w-full h-screen bg-transparent flex items-center justify-center gap-[300px]'>
			<h1 className='text-[230px] capitalize colaFont'>Feel</h1>
			<h1 className='text-[230px] capitalize colaFont'>Taste</h1>
		</div>
	)
}

export default Hero
