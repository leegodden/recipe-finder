// pages/meals/[id].tsx
import { GetServerSideProps } from 'next';
import Link from 'next/link';
import MealImageCard from '@/components/MealImageCard';
import MealIngredientsCard from '@/components/MealIngredientsCard';
import MealInstructionsCard from '@/components/MealInstructionsCard';
import MealVideoCard from '@/components/MealVideoCard';
import { getMealById } from '@/services/meals';

type Meal = {
	idMeal: string;
	strMeal: string;
	strCategory: string;
	strArea: string;
	strInstructions: string;
	strMealThumb: string;
	strTags?: string;
	strYoutube?: string;
	// Ingredients and measures
	[key: string]: any;
};

type MealDetailProps = {
	meal: Meal | null;
};

export default function MealDetail({ meal, error }: MealDetailProps & { error?: string }) {
	if (error) {
		return <p className='text-center text-red-600 bg-red-50 p-4 rounded-lg mt-8'>{error}</p>;
	}

	if (!meal) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<p className='text-center text-red-600 bg-red-50 p-6 rounded-lg text-xl font-semibold'>
					Oops! Meal not found.
				</p>
			</div>
		);
	}

	// Only render cards if meal exists
	const ingredients = Array.from({ length: 20 })
		.map((_, i) => ({
			ingredient: meal[`strIngredient${i + 1}`],
			measure: meal[`strMeasure${i + 1}`],
		}))
		.filter((ing) => ing.ingredient);

	return (
		<div className='min-h-screen bg-gray-50'>
			<div className='max-w-3xl mx-auto p-6 space-y-8'>
				<Link href='/' className='text-blue-600 mb-4 inline-block'>
					&larr; Back to recipes
				</Link>
				<h1 className='text-3xl font-bold mb-4'>{meal.strMeal}</h1>

				<MealImageCard
					image={meal.strMealThumb}
					name={meal.strMeal}
					category={meal.strCategory}
					area={meal.strArea}
					tags={meal.strTags}
				/>

				<MealIngredientsCard ingredients={ingredients} />
				<MealInstructionsCard instructions={meal.strInstructions} />

				{meal.strYoutube && <MealVideoCard youtubeUrl={meal.strYoutube} />}
			</div>
		</div>
	);
}

// Server-side fetching
export const getServerSideProps: GetServerSideProps = async ({ params }) => {
	const id = params?.id;

	// Optional: check if ID is numeric; you can skip this if API handles strings gracefully
	if (!id || isNaN(Number(id))) {
		return { notFound: true };
	}

	try {
		const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);

		if (!res.ok) {
			throw new Error('Network error');
		}

		const data = await res.json();
		const meal = data.meals?.[0] || null;

		if (!meal) {
			return { notFound: true }; // <- This triggers Next.js 404 page
		}

		return {
			props: { meal },
		};
	} catch (err) {
		return { notFound: true };
	}
};
