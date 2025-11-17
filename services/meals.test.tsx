import {
	searchMeals,
	getMealById,
	getCategories,
	filterMealsByCategory,
	filterMealsByArea,
} from '@/services/meals';

describe('Meals API service', () => {
	beforeEach(() => {
		global.fetch = jest.fn();
		jest.clearAllMocks();
	});

	it('searchMeals returns paginated results', async () => {
		const mockMeals = Array.from({ length: 15 }, (_, i) => ({
			idMeal: `${i}`,
			strMeal: `Meal ${i}`,
		}));
		(fetch as jest.Mock).mockResolvedValue({
			ok: true,
			json: async () => ({ meals: mockMeals }),
		});

		const { meals, totalPages } = await searchMeals('test', 2);
		expect(meals.length).toBe(6); // PAGE_SIZE = 9, page 2 should have remaining 6
		expect(totalPages).toBe(2);
	});

	it('getMealById returns a meal if found', async () => {
		const meal = { idMeal: '1', strMeal: 'Test Meal' };
		(fetch as jest.Mock).mockResolvedValue({
			ok: true,
			json: async () => ({ meals: [meal] }),
		});

		const result = await getMealById('1');
		expect(result).toEqual(meal);
	});

	it('getMealById returns null if not found', async () => {
		(fetch as jest.Mock).mockResolvedValue({
			ok: true,
			json: async () => ({ meals: null }),
		});

		const result = await getMealById('nonexistent');
		expect(result).toBeNull();
	});

	it('getCategories returns categories array', async () => {
		const categories = [{ idCategory: '1', strCategory: 'Beef' }];
		(fetch as jest.Mock).mockResolvedValue({
			ok: true,
			json: async () => ({ categories }),
		});

		const result = await getCategories();
		expect(result).toEqual(categories);
	});

	it('filterMealsByCategory returns meals', async () => {
		const meals = [{ idMeal: '1', strMeal: 'Meal 1' }];
		(fetch as jest.Mock).mockResolvedValue({
			ok: true,
			json: async () => ({ meals }),
		});

		const result = await filterMealsByCategory('Beef');
		expect(result).toEqual(meals);
	});

	it('filterMealsByArea returns meals', async () => {
		const meals = [{ idMeal: '1', strMeal: 'Meal 1' }];
		(fetch as jest.Mock).mockResolvedValue({
			ok: true,
			json: async () => ({ meals }),
		});

		const result = await filterMealsByArea('Italian');
		expect(result).toEqual(meals);
	});

	// -------------------------
	// Caching tests
	// -------------------------
	it('should use cache on repeated getMealById calls', async () => {
		// Reset modules to ensure cache is fresh
		jest.resetModules();
		const { getMealById } = await import('@/services/meals');

		const mockMeal = { idMeal: '1', strMeal: 'Test Meal' };

		(fetch as jest.Mock).mockResolvedValueOnce({
			ok: true,
			json: async () => ({ meals: [mockMeal] }),
		});

		// First call fetches from network
		const firstCall = await getMealById('1');
		expect(firstCall).toEqual(mockMeal);

		// Second call should hit cache
		const secondCall = await getMealById('1');
		expect(secondCall).toEqual(mockMeal);

		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('should use cache on repeated filterMealsByCategory calls', async () => {
		jest.resetModules();
		const { filterMealsByCategory } = await import('@/services/meals');

		const mockMeals = [{ idMeal: '1', strMeal: 'Meal 1' }];

		(fetch as jest.Mock).mockResolvedValueOnce({
			ok: true,
			json: async () => ({ meals: mockMeals }),
		});

		const firstCall = await filterMealsByCategory('Beef');
		expect(firstCall).toEqual(mockMeals);

		const secondCall = await filterMealsByCategory('Beef');
		expect(secondCall).toEqual(mockMeals);

		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('should use cache on repeated filterMealsByArea calls', async () => {
		jest.resetModules();
		const { filterMealsByArea } = await import('@/services/meals');

		const mockMeals = [{ idMeal: '1', strMeal: 'Meal 1' }];

		(fetch as jest.Mock).mockResolvedValueOnce({
			ok: true,
			json: async () => ({ meals: mockMeals }),
		});

		const firstCall = await filterMealsByArea('Italian');
		expect(firstCall).toEqual(mockMeals);

		const secondCall = await filterMealsByArea('Italian');
		expect(secondCall).toEqual(mockMeals);

		expect(fetch).toHaveBeenCalledTimes(1);
	});
});
