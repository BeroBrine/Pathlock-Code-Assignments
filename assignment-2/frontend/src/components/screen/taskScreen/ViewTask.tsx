import { useEffect, useState } from "react";
import type { ITask, ITaskUpdate } from "../../../types/types";
import { updateTask } from "../../../api/apiCalls"; // Import the updateTask API call

interface ViewTaskProps {
	task: ITask | null;
	setTasks: React.Dispatch<React.SetStateAction<ITask[]>>;
	setSelectedTask: React.Dispatch<React.SetStateAction<ITask | null>>;
}

const ViewTask = ({ task, setTasks, setSelectedTask }: ViewTaskProps) => {
	// Local state to hold the title being edited
	const [editedTitle, setEditedTitle] = useState(task?.title || "");

	// Sync local state when the selected task (prop) changes
	useEffect(() => {
		if (task) {
			setEditedTitle(task.title);
		} else {
			setEditedTitle(""); // Clear if no task is selected
		}
	}, [task]);

	// Check if the title has changed and is not empty
	const isChanged =
		task && editedTitle.trim() !== "" && editedTitle !== task.title;

	const handleUpdate = async () => {
		if (!task || !isChanged) return;

		const taskToUpdate: ITask = { ...task, title: editedTitle.trim() };

		// Prepare the DTO for the backend [cite: 102, 103, 104]
		const updateDto: ITaskUpdate = {
			title: taskToUpdate.title,
			dueDate: taskToUpdate.dueDate,
			isCompleted: taskToUpdate.isCompleted,
		};

		const resp = await updateTask(taskToUpdate.id, updateDto); // [cite: 859]

		// Note: The backend returns NoContent[cite: 80], so we trust our local update.
		// A full app might re-fetch.

		// Update the master list in ProjectDetail
		setTasks((prevTasks) =>
			prevTasks.map((t) => (t.id === taskToUpdate.id ? taskToUpdate : t)),
		);
		// Update the selected task as well to reflect the change
		setSelectedTask(taskToUpdate);
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			handleUpdate();
		} else if (e.key === "Escape") {
			setEditedTitle(task?.title || "");
		}
	};

	if (!task) {
		return (
			<div className="flex flex-col items-center justify-center h-full w-full bg-white rounded-xl shadow-md p-6 text-gray-500">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					strokeWidth={1.5}
					stroke="currentColor"
					className="w-16 h-16 mb-4 text-purple-300"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.02h.082c.746 0 1.479.103 2.18.298v.001c.642.185 1.258.374 1.849.559l.078.023c.355.109.704.22 1.047.334V18a1.5 1.5 0 01-1.5 1.5H1.5A1.5 1.5 0 010 18V6a1.5 1.5 0 011.5-1.5h10.379a2.25 2.25 0 012.183 2.923c-.279 1.15-.36 2.383-.238 3.593zm.38-2.61a.75.75 0 10-1.06-.84l-.67 2.68a.75.75 0 001.06.84l.67-2.68zm-.62 4.09c.353-.13.712-.257 1.07-.384.582-.196 1.157-.386 1.716-.569l-.078-.023a4.274 4.274 0 00-1.849-.559c-.611-.184-1.22-.317-1.821-.399a.75.75 0 00-.707 1.282zM19.5 10.5c-.378 0-.743.08-1.082.239l-.494-2.464c-.161-.803.224-1.602 1.028-1.763l.004-.001c.804-.16 1.602.224 1.763 1.028l.494 2.464c.34-.158.705-.238 1.082-.238 2.33 0 4.5 1.942 4.5 4.331s-2.17 4.332-4.5 4.332a4.502 4.502 0 01-2.072-.511l-.494 2.464c-.16.803-.959 1.188-1.763 1.028l-.001-.001c-.803-.161-1.188-.959-1.028-1.763l.494-2.464a4.502 4.502 0 01-2.072-.511v-.001C17.17 17.059 15 15.117 15 12.729c0-2.388 2.17-4.331 4.5-4.331zm0 3.19c.773 0 1.401-.63 1.401-1.419 0-.79-.628-1.42-1.401-1.42a1.402 1.402 0 00-1.4 1.42c0 .789.628 1.419 1.4 1.419z"
					/>
				</svg>
				<p className="text-xl font-semibold">
					Select a task to view its details
				</p>
			</div>
		);
	}

	const statusClass = task.isCompleted
		? "text-green-600 bg-green-100"
		: "text-yellow-600 bg-yellow-100";

	return (
		<div className="flex flex-col h-full w-full bg-white rounded-xl shadow-md p-6 relative">
			{/* Update Button */}
			{isChanged && (
				<button
					onClick={handleUpdate}
					className="absolute top-6 right-6 px-4 py-2 font-semibold text-white bg-purple-500 rounded-lg shadow-md hover:bg-purple-600 transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
				>
					Update
				</button>
			)}
			<div className="flex items-center space-x-2 mb-6">
				<span
					className={`px-3 py-1 rounded-full text-sm font-semibold ${statusClass}`}
				>
					{task.isCompleted ? "Completed" : "Pending"}
				</span>
				<span className="text-gray-500 text-sm">
					Task ID: {task.id.substring(0, 8)}...
				</span>
			</div>
			<input
				type="text"
				value={editedTitle}
				onChange={(e) => setEditedTitle(e.target.value)}
				onKeyDown={handleKeyDown}
				className="text-lg  text-gray-800 mb-4 bg-transparent border-none p-0 focus:ring-0 focus:outline-none w-[80%]"
				placeholder="Enter a task title"
			/>
		</div>
	);
};

export default ViewTask;
