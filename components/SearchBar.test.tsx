// __tests__/SearchBar.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SearchBar from '@/components/SearchBar';

// Mock Next.js useRouter
const pushMock = jest.fn();
jest.mock('next/router', () => ({
	useRouter: () => ({
		push: pushMock,
	}),
}));

describe('SearchBar', () => {
	beforeEach(() => {
		pushMock.mockClear();
	});

	it('renders without crashing', () => {
		const mockOnSearch = jest.fn();
		const { container } = render(<SearchBar onSearch={mockOnSearch} />);
		expect(container).toBeInTheDocument();
	});

	it('updates input value on change', () => {
		const mockOnSearch = jest.fn();
		render(<SearchBar onSearch={mockOnSearch} />);

		const input = screen.getByLabelText('Search for meals') as HTMLInputElement;
		fireEvent.change(input, { target: { value: 'pasta' } });

		expect(input.value).toBe('pasta');
	});

	it('calls router.push on form submit', () => {
		const mockOnSearch = jest.fn();
		render(<SearchBar onSearch={mockOnSearch} />);

		const input = screen.getByLabelText('Search for meals') as HTMLInputElement;
		fireEvent.change(input, { target: { value: 'pizza' } });

		const form = input.closest('form')!;
		fireEvent.submit(form);

		expect(pushMock).toHaveBeenCalledWith('/?s=pizza');
	});
});
