export default function Custom404() {
	return (
		<div className='min-h-screen flex items-center justify-center bg-gray-50'>
			<div className='text-center'>
				<h1 className='text-6xl font-bold text-gray-800 mb-4'>404</h1>
				<p className='text-xl text-gray-600 mb-6'>Oops! Meal not found.</p>
				<a href='/' className='text-blue-600 underline'>
					Go back to home
				</a>
			</div>
		</div>
	);
}
