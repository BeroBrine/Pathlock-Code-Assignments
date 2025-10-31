import { useState } from "react";
import { createTask } from "../../../api/apiCalls";
import type { ITask } from "../../../types/types";
import { getErrorMessage } from "../../../api/axiosInstance";

const RefreshIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		fill="none"
		viewBox="0 0 24 24"
		strokeWidth={1.5}
		stroke="currentColor"
		className="w-5 h-5"
	>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.183m0 0h-4.992m4.992 0v-4.993"
		/>
	</svg>
);

const AddTask = ({
	setTasks,
	onRefresh,
	projectId, // New prop
}: {
	setTasks: React.Dispatch<React.SetStateAction<ITask[]>>;
	onRefresh: () => void;
	projectId: string; // New prop
}) => {
	const [newTaskTitle, setNewTaskTitle] = useState("");
	const [error, setError] = useState<string | null>(null);

	const handleAddTask = async () => {
		if (newTaskTitle.trim() === "") return;
		setError(null);

		try {
			// Call the new API [cite: 858]
			const addedTask = await createTask(projectId, newTaskTitle, null);
			setTasks((prevTasks) => [...prevTasks, addedTask]);
			setNewTaskTitle("");
		} catch (err) {
			setError(getErrorMessage(err));
		}
	};

	return (
		<div className="flex flex-col w-full space-y-2">
			{error && (
				<div className="p-2 text-sm text-red-800 bg-red-100 rounded-lg">
					{error}
				</div>
			)}
			<div className="flex w-full space-x-3 justify-between">
				<input
					type="text"
					value={newTaskTitle}
					onChange={(e) => setNewTaskTitle(e.target.value)}
					placeholder="Add a new task..."
					className=" w-full p-3 rounded-lg border-2 border-transparent focus:border-purple-400 focus:ring-0 focus:outline-none shadow-sm"
				/>
				<button
					type="submit"
					className="px-4 py-3 font-semibold text-white bg-purple-500 rounded-lg shadow-md hover:bg-purple-600 transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
					onClick={() => handleAddTask()}
				>
					Add
				</button>
				<button
					type="button"
					onClick={onRefresh}
					title="Refresh tasks from server"
					className="px-3 py-3 font-semibold text-gray-600 bg-white rounded-lg shadow-md hover:bg-gray-100 transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
				>
					<RefreshIcon />
				</button>
			</div>
		</div>
	);
};

export default AddTask;
