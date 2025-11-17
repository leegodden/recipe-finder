import type { Category, Area } from '@/types/meal';

/**
 * Props for the FilterPanel component
 */
interface FilterPanelProps {
	/** Array of available category options */
	categories: Category[];
	/** Array of available area/cuisine options */
	areas: Area[];
	/** Array of currently selected categories */
	selectedCategories: string[];
	/** Array of currently selected areas */
	selectedAreas: string[];
	/** Callback when a category is toggled */
	onCategoryToggle: (category: string) => void;
	/** Callback when an area is toggled */
	onAreaToggle: (area: string) => void;
}

/**
 * FilterPanel Component (Placeholder)
 *
 * Placeholder component for filter functionality.
 * To be implemented with category and area/cuisine filters.
 *
 * The component receives all necessary props for implementation:
 * - categories/areas: Available filter options
 * - selectedCategories/selectedAreas: Currently active filters
 * - onCategoryToggle/onAreaToggle: Callbacks to update filter state
 *
 * This should be implemented with checkboxes or similar UI controls.
 **/
export default function FilterPanel({
	categories,
	areas,
	selectedCategories,
	selectedAreas,
	onCategoryToggle,
	onAreaToggle,
}: FilterPanelProps) {
	return (
		<div className='bg-white rounded-lg shadow-md p-6 space-y-6'>
			<h2 className='text-xl font-semibold text-gray-900'>Filters</h2>

			{/* Categories */}
			<div>
				<h3 className='text-lg font-semibold mb-2'>Categories</h3>
				<ul className='space-y-1'>
					{categories.map((category) => (
						<li key={category.idCategory} className='flex items-center'>
							<input
								type='checkbox'
								id={`cat-${category.idCategory}`}
								className='mr-2'
								checked={selectedCategories.includes(category.strCategory)}
								onChange={() => onCategoryToggle(category.strCategory)}
							/>
							<label htmlFor={`cat-${category.idCategory}`}>{category.strCategory}</label>
						</li>
					))}
				</ul>
			</div>

			{/* Areas */}
			<div>
				<h3 className='text-lg font-semibold mb-2'>Areas / Cuisines</h3>
				<ul className='space-y-1'>
					{areas.map((area) => (
						<li key={area.strArea} className='flex items-center'>
							<input
								type='checkbox'
								id={`area-${area.strArea}`}
								className='mr-2'
								checked={selectedAreas.includes(area.strArea)}
								onChange={() => onAreaToggle(area.strArea)}
							/>
							<label htmlFor={`area-${area.strArea}`}>{area.strArea}</label>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
