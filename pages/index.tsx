import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import SearchBar from '@/components/SearchBar';
import FilterPanel from '@/components/FilterPanel';
import ActiveFilters from '@/components/ActiveFilters';
import MealCard from '@/components/MealCard';
import Pagination from '@/components/Pagination';
import EmptyState from '@/components/EmptyState';

import { getCategories } from '@/services/meals';

type HomeProps = {
	initialMeals: any[];
	initialQuery: string;
};

type Category = {
	idCategory: string;
	strCategory: string;
	strCategoryThumb: string;
	strCategoryDescription: string;
};

type FilterPanelProps = {
	categories: Category[];
	areas: { strArea: string }[];
	selectedCategories: string[];
	selectedAreas: string[];
	onCategoryToggle: (category: string) => void;
	onAreaToggle: (area: string) => void;
};

const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

const mockAreas = [
	{ strArea: 'Italian' },
	{ strArea: 'Mexican' },
	{ strArea: 'Chinese' },
	{ strArea: 'American' },
];

// Home component
export default function Home({ initialMeals, initialQuery }: HomeProps) {
	const [meals, setMeals] = useState(initialMeals);
	const [categories, setCategories] = useState<any[]>([]);
	const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
	const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState(initialQuery);

	// Pagination
	const [currentPage, setCurrentPage] = useState(1);
	const mealsPerPage = 20; // or any number you prefer
	const [totalMeals, setTotalMeals] = useState(initialMeals.length || 0);

	const router = useRouter();

	const fetchCategories = async () => {
		try {
			const data = await getCategories();
			setCategories(data);
		} catch (err) {
			console.error('Failed to fetch categories', err);
			setCategories([]);
		}
	};

	// Handle search input
	const handleSearch = (query: string) => {
		setSearchQuery(query);
		setSelectedCategories([]);
		setSelectedAreas([]);
		setCurrentPage(1);
		router.push(`/?s=${encodeURIComponent(query)}`); // triggers SSR
	};

	const handleCategoryToggle = (category: string) => {
		const newSelected = selectedCategories.includes(category) ? [] : [category];
		setSelectedCategories(newSelected);
		setCurrentPage(1);

		fetchMeals(searchQuery, newSelected[0], selectedAreas[0]);
	};

	const handleAreaToggle = (area: string) => {
		const newSelected = selectedAreas.includes(area) ? [] : [area];
		setSelectedAreas(newSelected);
		setCurrentPage(1);

		// Fetch meals based on current search query, selected category, and new area
		fetchMeals(searchQuery, selectedCategories[0], newSelected[0]);
	};

	// Placeholder handlers for filters
	const handleRemoveCategory = (category: string) => handleCategoryToggle(category);
	const handleRemoveArea = (area: string) => handleAreaToggle(area);

	const fetchMeals = async (query?: string, category?: string, area?: string) => {
		try {
			setLoading(true);
			setError(null);

			let url = '';
			if (category) {
				url = `${API_BASE}/filter.php?c=${encodeURIComponent(category)}`;
			} else if (area) {
				url = `${API_BASE}/filter.php?a=${encodeURIComponent(area)}`;
			} else {
				url = `${API_BASE}/search.php?s=${encodeURIComponent(query || '')}`;
			}

			const response = await fetch(url);

			if (!response.ok) {
				throw new Error(`Network error: ${response.status}`);
			}

			const data = await response.json();
			const allMeals = data.meals || [];

			if (!allMeals.length) {
				setMeals([]);
				setTotalMeals(0);
				return;
			}

			setTotalMeals(allMeals.length);

			// Slice meals for current page
			const startIndex = (currentPage - 1) * mealsPerPage;
			const endIndex = startIndex + mealsPerPage;
			setMeals(allMeals.slice(startIndex, endIndex));
		} catch (err: any) {
			console.error(err);
			setError('Network error occurred. Please check your connection and try again.');
			setMeals([]);
			setTotalMeals(0);
		} finally {
			setLoading(false);
		}
	};

	const handlePageChange = (page: number) => {
		setCurrentPage(page);
	};

	// Initial fetch on mount
	useEffect(() => {
		fetchMeals(''); // Fetch default meals
		fetchCategories(); // Fetch live categories
	}, []);

	useEffect(() => {
		if (!router.isReady) return;

		const query = (router.query.s as string) || '';
		setSearchQuery(query);

		// Fetch meals client-side when query changes
		fetchMeals(query, selectedCategories[0], selectedAreas[0]);
	}, [router.query.s]);

	useEffect(() => {
		fetchMeals(searchQuery, selectedCategories[0], selectedAreas[0]);
	}, [currentPage]);

	return (
		<div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
				<header className='mb-8'>
					<h1 className='text-4xl font-bold text-gray-900 dark:text-white mb-2'>
						Recipe Finder
					</h1>
					<p className='text-gray-600 dark:text-gray-400'>
						Search and discover delicious meals from around the world
					</p>
				</header>

				{/* Search Bar */}
				<div className='mb-6'>
					<SearchBar placeholder='Search for meals...' onSearch={handleSearch} />
				</div>

				<div className='flex flex-col lg:flex-row gap-6'>
					{/* Sidebar - Filters */}
					<aside className='lg:w-64 flex-shrink-0'>
						<FilterPanel
							categories={categories}
							areas={mockAreas}
							selectedCategories={selectedCategories} // <-- use state
							selectedAreas={selectedAreas} // <-- use state
							onCategoryToggle={handleCategoryToggle}
							onAreaToggle={handleAreaToggle}
						/>
					</aside>

					{/* Main Content */}
					<main className='flex-1'>
						{/* Active Filters */}
						<ActiveFilters
							selectedCategories={selectedCategories}
							selectedAreas={selectedAreas}
							onRemoveCategory={handleRemoveCategory}
							onRemoveArea={handleRemoveArea}
						/>

						{/* Meal Grid */}
						<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
							{loading && <p>Loading meals...</p>}
							{error && (
								<p className='text-center text-red-600 bg-red-50 p-4 rounded-lg col-span-full'>
									{error}
								</p>
							)}
							{!loading && meals.length === 0 && (
								<EmptyState
									searchQuery={searchQuery}
									selectedCategories={selectedCategories}
									selectedAreas={selectedAreas}
								/>
							)}

							{meals.map((meal: any) => (
								<MealCard
									key={meal.idMeal}
									id={meal.idMeal}
									name={meal.strMeal}
									thumbnail={meal.strMealThumb}
									category={meal.strCategory}
									area={meal.strArea}
								/>
							))}
						</div>

						<Pagination
							currentPage={currentPage}
							totalPages={Math.ceil(totalMeals / mealsPerPage)}
							onPageChange={handlePageChange}
						/>
					</main>
				</div>
			</div>
		</div>
	);
}

export async function getServerSideProps(context: any) {
	const query = context.query.s || '';
	const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

	let meals = [];
	try {
		const res = await fetch(`${API_BASE}/search.php?s=${encodeURIComponent(query)}`);
		const data = await res.json();
		if (data.meals) meals = data.meals;
	} catch (err) {
		meals = [];
	}

	return {
		props: {
			initialMeals: meals,
			initialQuery: query,
		},
	};
}
