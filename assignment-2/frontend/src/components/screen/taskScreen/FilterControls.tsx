export type Filter = "all" | "active" | "completed";

interface FilterControlsProps {
	filter: Filter;
	setFilter: React.Dispatch<React.SetStateAction<Filter>>;
	taskCount: number;
}

// Helper component for a single filter button
const FilterButton = ({
	isActive,
	onClick,
	children,
}: {
	isActive: boolean;
	onClick: () => void;
	children: React.ReactNode;
}) => {
	const baseClasses =
		"px-4 py-2 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75";
	const activeClasses = "bg-purple-500 text-white shadow-md";
	const inactiveClasses = "bg-white text-gray-600 hover:bg-gray-100 shadow-sm";

	return (
		<button
			onClick={onClick}
			className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
		>
			{children}
		</button>
	);
};

export const FilterControls = ({
	filter,
	setFilter,
	taskCount,
}: FilterControlsProps) => {
	return (
		<div className="flex justify-between items-center w-full space-x-2 my-3">
			<div className="flex space-x-2">
				<FilterButton
					isActive={filter === "all"}
					onClick={() => setFilter("all")}
				>
					All
				</FilterButton>
				<FilterButton
					isActive={filter === "active"}
					onClick={() => setFilter("active")}
				>
					Active
				</FilterButton>
				<FilterButton
					isActive={filter === "completed"}
					onClick={() => setFilter("completed")}
				>
					Completed
				</FilterButton>
			</div>
			<span className="text-gray-500 font-medium">
				{taskCount} {taskCount === 1 ? "task" : "tasks"}
			</span>
		</div>
	);
};
