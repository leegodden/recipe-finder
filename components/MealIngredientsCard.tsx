// components/MealIngredientsCard.tsx
import React from 'react';

type Ingredient = { ingredient: string; measure: string };

type Props = {
	ingredients: Ingredient[];
};

export default function MealIngredientsCard({ ingredients }: Props) {
	return (
		<div className='bg-white rounded-xl shadow-lg p-6'>
			<h2 className='text-2xl font-bold mb-4'>Ingredients</h2>
			<ul className='list-disc pl-6 space-y-1'>
				{ingredients.map((item, index) => (
					<li key={index}>
						<span className='font-medium'>{item.ingredient}</span>
						{item.measure && <span className='text-gray-600'> — {item.measure}</span>}
					</li>
				))}
			</ul>
		</div>
	);
}
