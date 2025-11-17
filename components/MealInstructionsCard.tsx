interface MealInstructionsCardProps {
	instructions?: string | null;
}

export default function MealInstructionsCard({ instructions }: MealInstructionsCardProps) {
	if (!instructions || instructions.trim() === '') {
		return (
			<div className='text-center p-6 bg-yellow-50 rounded-lg border border-yellow-200'>
				<p className='text-yellow-800 font-semibold text-lg'>
					Oops! Instructions for this meal are not available.
				</p>
			</div>
		);
	}

	const lines = instructions.split(/\r?\n/).filter((line) => line.trim() !== '');

	return (
		<div className='bg-white rounded-lg p-6 shadow-sm'>
			<h2 className='text-xl font-semibold mb-4'>Instructions</h2>
			<ul className='list-disc pl-6 space-y-3 text-gray-800 leading-relaxed'>
				{lines.map((line, index) => (
					<li key={index}>{line.trim()}</li>
				))}
			</ul>
		</div>
	);
}
