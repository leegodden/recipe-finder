// __tests__/MealIngredientsCard.test.tsx
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MealIngredientsCard from '@/components/MealIngredientsCard';

describe('MealIngredientsCard', () => {
	const ingredients = [
		{ ingredient: 'Chicken', measure: '200g' },
		{ ingredient: 'Salt', measure: '1 tsp' },
		{ ingredient: 'Pepper', measure: '' }, // test optional measure
	];

	it('renders without crashing', () => {
		const { container } = render(<MealIngredientsCard ingredients={[]} />);
		expect(container).toBeInTheDocument();
	});

	it("displays the heading 'Ingredients'", () => {
		render(<MealIngredientsCard ingredients={[]} />);
		expect(screen.getByText('Ingredients')).toBeInTheDocument();
	});

	it('renders all ingredients with measures', () => {
		render(<MealIngredientsCard ingredients={ingredients} />);

		// Ingredient names
		expect(screen.getByText('Chicken')).toBeInTheDocument();
		expect(screen.getByText('Salt')).toBeInTheDocument();
		expect(screen.getByText('Pepper')).toBeInTheDocument();

		// Measures
		expect(screen.getByText('— 200g')).toBeInTheDocument();
		expect(screen.getByText('— 1 tsp')).toBeInTheDocument();

		// Ingredient without measure should render only the name
		expect(screen.queryByText('— ')).not.toBeInTheDocument();
	});
});
