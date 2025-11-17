// components/MealImageCard.tsx
import React from 'react';

type Props = {
	image: string;
	name: string;
	category?: string;
	area?: string;
	tags?: string;
};

export default function MealImageCard({ image, name, category, area, tags }: Props) {
	return (
		<div className='bg-white rounded-xl shadow-lg overflow-hidden mb-6'>
			<img src={image} alt={name} className='w-full h-96 object-cover' />
			<div className='p-6 flex flex-wrap gap-2'>
				{category && (
					<span className='bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full'>
						{category}
					</span>
				)}
				{area && (
					<span className='bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full'>
						{area}
					</span>
				)}
				{tags &&
					tags.split(',').map((tag: string) => (
						<span
							key={tag}
							className='bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full'
						>
							{tag}
						</span>
					))}
			</div>
		</div>
	);
}
