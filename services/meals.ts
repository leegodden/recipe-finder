// services/meals.ts
const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

type CacheEntry = {
	timestamp: number;
	data: any;
};

const cache: Record<string, CacheEntry> = {};
const CACHE_TTL = 1000 * 60 * 5; // 5 minutes

function getCached(key: string) {
	const entry = cache[key];
	if (!entry) return null;

	if (Date.now() - entry.timestamp < CACHE_TTL) {
		return entry.data;
	} else {
		delete cache[key]; // expired
		return null;
	}
}

function setCache(key: string, data: any) {
	cache[key] = {
		timestamp: Date.now(),
		data,
	};
}

const PAGE_SIZE = 9; // Number of meals per page

export async function searchMeals(query: string, page: number = 1) {
	const key = `search:${query}`;
	const cached = getCached(key);
	let meals: any[] = [];

	if (cached) {
		meals = cached;
	} else {
		const res = await fetch(`${API_BASE}/search.php?s=${encodeURIComponent(query)}`);
		const data = await res.json();
		meals = data.meals || [];
		setCache(key, meals);
	}

	const totalPages = Math.ceil(meals.length / PAGE_SIZE);
	const paginatedMeals = meals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

	return { meals: paginatedMeals, totalPages };
}

export async function getMealById(id: string) {
	const key = `meal:${id}`;
	const cached = getCached(key);
	if (cached) return cached;

	const res = await fetch(`${API_BASE}/lookup.php?i=${id}`);
	if (!res.ok) return null;

	const data = await res.json();
	const meal = data.meals ? data.meals[0] : null;

	setCache(key, meal);
	return meal;
}

export async function getCategories() {
	const key = `categories`;
	const cached = getCached(key);
	if (cached) return cached;

	const res = await fetch(`${API_BASE}/categories.php`);
	const data = await res.json();
	const categories = data.categories || [];
	setCache(key, categories);
	return categories;
}

export async function filterMealsByCategory(category: string) {
	const key = `filter:category:${category}`;
	const cached = getCached(key);
	if (cached) return cached;

	const res = await fetch(`${API_BASE}/filter.php?c=${encodeURIComponent(category)}`);
	const data = await res.json();
	const meals = data.meals || [];
	setCache(key, meals);
	return meals;
}

export async function filterMealsByArea(area: string) {
	const key = `filter:area:${area}`;
	const cached = getCached(key);
	if (cached) return cached;

	const res = await fetch(`${API_BASE}/filter.php?a=${encodeURIComponent(area)}`);
	const data = await res.json();
	const meals = data.meals || [];
	setCache(key, meals);
	return meals;
}
