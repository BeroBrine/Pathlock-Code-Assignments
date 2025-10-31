import { deleteTask, updateTask } from "../../../api/apiCalls.ts";
import TaskContainer from "./TaskContainer.tsx";
import type { ITask } from "../../../types/types.ts";
import type { Filter } from "./FilterControls.tsx";

export interface ISidebarProps {
	tasks: ITask[]; // These are now the *filtered* tasks
	setTasks: React.Dispatch<React.SetStateAction<ITask[]>>;
	setSelectedTask: React.Dispatch<React.SetStateAction<ITask | null>>;
	filter: Filter;
}

const Sidebar = ({
	tasks,
	setTasks,
	setSelectedTask,
	filter, // This prop is accepted but not directly used for filtering here
}: ISidebarProps) => {
	const handleToggleComplete = async (taskToUpdate: ITask) => {
		console.warn("Updating for: ", taskToUpdate);
		const resp = await updateTask(taskToUpdate);
		if (resp.error) {
			throw Error(String(resp.error));
		}
		setTasks((prevTasks) =>
			prevTasks.map((task) =>
				task.id === taskToUpdate.id
					? { ...task, isCompleted: !task.isCompleted }
					: task,
			),
		);
	};

	const handleDeleteTask = async (id: string) => {
		const resp = await deleteTask(id);
		if (resp.error) {
			throw Error(String(resp.error));
		}
		setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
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
