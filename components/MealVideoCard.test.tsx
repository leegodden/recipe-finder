// components/MealVideoCard.test.tsx
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MealVideoCard from '@/components/MealVideoCard';

describe('MealVideoCard', () => {
	it('renders without crashing', () => {
		const { container } = render(
			<MealVideoCard youtubeUrl='https://www.youtube.com/watch?v=dQw4w9WgXcQ' />
		);
		expect(container).toBeInTheDocument();
	});

	it('displays the correct video iframe', () => {
		const youtubeUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
		render(<MealVideoCard youtubeUrl={youtubeUrl} />);

		const iframe = screen.getByTitle('YouTube video player') as HTMLIFrameElement;
		expect(iframe).toBeInTheDocument();
		expect(iframe.src).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
	});

	it("renders the heading 'Video Tutorial'", () => {
		render(<MealVideoCard youtubeUrl='https://www.youtube.com/watch?v=dQw4w9WgXcQ' />);
		expect(screen.getByText('Video Tutorial')).toBeInTheDocument();
	});
});
