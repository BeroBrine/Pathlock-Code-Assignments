import { deleteTask, updateTask } from "../../../api/apiCalls";
import TaskContainer from "./TaskContainer.tsx";
import type { ITask, ITaskUpdate } from "../../../types/types.ts";
import type { Filter } from "./FilterControls.tsx";

export interface ISidebarProps {
	tasks: ITask[]; // These are the *filtered* tasks
	setTasks: React.Dispatch<React.SetStateAction<ITask[]>>;
	setSelectedTask: React.Dispatch<React.SetStateAction<ITask | null>>;
	filter: Filter;
}

const Sidebar = ({ tasks, setTasks, setSelectedTask }: ISidebarProps) => {
	const handleToggleComplete = async (taskToUpdate: ITask) => {
		console.warn("Updating for: ", taskToUpdate);

		// Prepare the DTO for the backend [cite: 102, 103, 104]
		const updateDto: ITaskUpdate = {
			title: taskToUpdate.title,
			dueDate: taskToUpdate.dueDate,
			isCompleted: taskToUpdate.isCompleted,
		};

		try {
			await updateTask(taskToUpdate.id, updateDto); // [cite: 859]
			setTasks((prevTasks) =>
				prevTasks.map((task) =>
					task.id === taskToUpdate.id
						? { ...task, isCompleted: taskToUpdate.isCompleted }
						: task,
				),
			);
		} catch (err) {
			console.error("Failed to update task", err);
			// Optionally revert state here
		}
	};

	const handleDeleteTask = async (id: string) => {
		try {
			await deleteTask(id); // [cite: 860]
			setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
		} catch (err) {
			console.error("Failed to delete task", err);
		}
	};
	return (
		<div className="flex flex-col h-full space-y-2">
			<div className=" pr-1">
				{[...tasks] // Create a copy to sort
					.sort((a, b) => Number(a.isCompleted) - Number(b.isCompleted)) // Show incomplete first
					.map((task) => (
						<TaskContainer
							key={task.id}
							task={task}
							onToggleComplete={handleToggleComplete}
							onDelete={handleDeleteTask}
							setSelectedTask={setSelectedTask}
						/>
					))}
			</div>
		</div>
	);
};

export default Sidebar;
