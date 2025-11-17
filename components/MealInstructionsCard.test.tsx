import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MealInstructionsCard from '@/components/MealInstructionsCard';

describe('MealInstructionsCard', () => {
	it('renders without crashing', () => {
		const { container } = render(<MealInstructionsCard />);
		expect(container).toBeInTheDocument();
	});

	it('displays the fallback message when instructions are null', () => {
		render(<MealInstructionsCard instructions={null} />);
		expect(
			screen.getByText('Oops! Instructions for this meal are not available.')
		).toBeInTheDocument();
	});

	it('displays the fallback message when instructions are empty', () => {
		render(<MealInstructionsCard instructions='' />);
		expect(
			screen.getByText('Oops! Instructions for this meal are not available.')
		).toBeInTheDocument();
	});

	it('renders instructions split into list items', () => {
		const instructions = `Step 1: Preheat oven\nStep 2: Mix ingredients\nStep 3: Bake for 20 mins`;
		render(<MealInstructionsCard instructions={instructions} />);

		expect(screen.getByText('Instructions')).toBeInTheDocument();
		expect(screen.getByText('Step 1: Preheat oven')).toBeInTheDocument();
		expect(screen.getByText('Step 2: Mix ingredients')).toBeInTheDocument();
		expect(screen.getByText('Step 3: Bake for 20 mins')).toBeInTheDocument();
		expect(
			screen.queryByText('Oops! Instructions for this meal are not available.')
		).not.toBeInTheDocument();
	});
});
