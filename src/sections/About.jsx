import React from 'react'

function About({id = 'about'}) {
	return (
		<div id={id} className='w-full h-screen bg-transparent flex items-center justify-start px-[200px]'>
			<h1 className='text-2xl font-bold max-w-2xl leading-snug'>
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