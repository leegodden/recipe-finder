// __tests__/MealImageCard.test.tsx
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MealImageCard from '@/components/MealImageCard';

describe('MealImageCard', () => {
	const props = {
		image: 'https://example.com/image.jpg',
		name: 'Test Meal',
		category: 'Dessert',
		area: 'Italian',
		tags: 'Sweet,Fruit',
	};

	it('renders without crashing', () => {
		const { container } = render(<MealImageCard {...props} />);
		expect(container).toBeInTheDocument();
	});

	it('displays the image with correct alt text', () => {
		render(<MealImageCard {...props} />);
		const img = screen.getByAltText('Test Meal');
		expect(img).toBeInTheDocument();
		expect(img).toHaveAttribute('src', props.image);
	});

	it('renders category, area, and tags correctly', () => {
		render(<MealImageCard {...props} />);

		expect(screen.getByText('Dessert')).toBeInTheDocument();
		expect(screen.getByText('Italian')).toBeInTheDocument();
		expect(screen.getByText('Sweet')).toBeInTheDocument();
		expect(screen.getByText('Fruit')).toBeInTheDocument();
	});

	it('renders correctly when optional props are missing', () => {
		render(<MealImageCard image='https://example.com/image.jpg' name='No Tags Meal' />);

		expect(screen.getByAltText('No Tags Meal')).toBeInTheDocument();
		// Category, area, and tags should not be in the document
		expect(screen.queryByText('Dessert')).not.toBeInTheDocument();
		expect(screen.queryByText('Italian')).not.toBeInTheDocument();
		expect(screen.queryByText('Sweet')).not.toBeInTheDocument();
	});
});
