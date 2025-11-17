// components/MealVideoCard.tsx
import React from 'react';

type Props = {
	youtubeUrl: string;
};

export default function MealVideoCard({ youtubeUrl }: Props) {
	const videoId = youtubeUrl.split('v=')[1];
	return (
		<div className='bg-white rounded-xl shadow-lg p-6'>
			<h2 className='text-2xl font-bold mb-4'>Video Tutorial</h2>
			<div className='w-full h-96 overflow-hidden rounded-lg shadow-sm'>
				<iframe
					src={`https://www.youtube.com/embed/${videoId}`}
					title='YouTube video player'
					allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
					allowFullScreen
					className='w-full h-full rounded-lg'
				></iframe>
			</div>
		</div>
	);
}
