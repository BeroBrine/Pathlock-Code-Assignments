import type { ITask } from "../../../types/types";
import type { ISidebarProps } from "./Sidebar";

type onSelectTask = Pick<ISidebarProps, "setSelectedTask">;

interface TaskContainerProps extends onSelectTask {
	task: ITask;
	onToggleComplete: (task: ITask) => void;
	onDelete: (id: string) => void;
}

const TaskContainer = ({
	task,
	onToggleComplete,
	onDelete,
	setSelectedTask,
}: TaskContainerProps) => {
	//
	const { id, title, isCompleted } = task;

	const titleClasses = `text-lg text-gray-800 transition-all ${
		isCompleted ? "line-through text-gray-400" : ""
	}`;
	const checkboxClasses = `form-checkbox h-6 w-6 rounded-md border-gray-300 transition-all text-purple-500 focus:ring-purple-400 ${
		isCompleted ? "opacity-50" : ""
	}`;
	return (
		<div
			onClick={() => setSelectedTask(task)}
			className="flex items-center justify-between p-4 mb-3 bg-white rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:cursor-pointer w-full"
		>
			<div className="flex items-center space-x-4">
				<input
					type="checkbox"
					checked={isCompleted}
					onChange={(e) => {
						// Stop click from propagating to the parent div
						e.stopPropagation();
						const newTask = { ...task, isCompleted: !task.isCompleted };
						onToggleComplete(newTask);
					}}
					className={checkboxClasses}
				/>
				<p className={titleClasses}>{title}</p>
			</div>
			<button
				onClick={(e) => {
					// Stop click from propagating to the parent div
					e.stopPropagation();
					onDelete(id);
				}}
				className="text-gray-400 hover:text-pink-500 transition-colors"
			>
				{/* Simple SVG for a delete icon */}
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					strokeWidth={1.5}
					stroke="currentColor"
					className="w-6 h-6"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		</div>
	);
};

export default TaskContainer;
