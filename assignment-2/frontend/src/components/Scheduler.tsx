import { useState, useEffect } from "react";
import type { ITask, SchedulerTaskDto } from "../types/types";
import { scheduleTasks } from "../api/apiCalls";
import { getErrorMessage } from "../api/axiosInstance";

interface SchedulerProps {
	tasks: ITask[];
	projectId: string;
}

export default function Scheduler({ tasks, projectId }: SchedulerProps) {
	const [schedulerTasks, setSchedulerTasks] = useState<SchedulerTaskDto[]>([]);
	const [recommendedOrder, setRecommendedOrder] = useState<string[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		setSchedulerTasks(
			tasks.map((t) => ({
				title: t.title,
				estimatedHours: 0,
				dueDate: t.dueDate,
				dependencies: [],
			})),
		);
	}, [tasks]);

	const handleDependencyChange = (index: number, depsString: string) => {
		const newDeps = depsString
			.split(",")
			.map((d) => d.trim())
			.filter(Boolean);

		setSchedulerTasks((prev) =>
			prev.map((task, i) =>
				i === index ? { ...task, dependencies: newDeps } : task,
			),
		);
	};

	const handleGenerateSchedule = async () => {
		setLoading(true);
		setError(null);
		setRecommendedOrder([]);
		try {
			const response = await scheduleTasks(projectId, schedulerTasks);
			setRecommendedOrder(response.recommendedOrder);
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex flex-col h-full w-full bg-white rounded-xl shadow-md p-6">
			<h2 className="text-2xl font-bold text-gray-700 mb-4">Smart Scheduler</h2>
			<p className="text-gray-600 mb-4">
				Define dependencies for your tasks (titles must match exactly,
				comma-separated) and generate a recommended work order.
			</p>

			<div className="space-y-2 mb-4 overflow-y-auto max-h-64 no-scrollbar pr-2">
				{schedulerTasks.map((task, index) => (
					<div key={index} className="flex items-center space-x-3">
						<label className="w-1/3 truncate font-semibold" title={task.title}>
							{task.title}
						</label>
						<input
							type="text"
							placeholder="Dependencies (e.g. Task A, Task B)"
							value={task.dependencies.join(", ")}
							onChange={(e) => handleDependencyChange(index, e.target.value)}
							className="w-2/3 p-2 rounded-lg border-2 border-transparent focus:border-blue-400 focus:ring-0 focus:outline-none shadow-sm"
						/>
					</div>
				))}
			</div>

			<button
				onClick={handleGenerateSchedule}
				disabled={loading}
				className="w-full px-4 py-3 font-semibold text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600 transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 disabled:opacity-50"
			>
				{loading ? "Generating..." : "Generate Recommended Order"}
			</button>

			{error && (
				<div className="mt-4 p-3 text-red-800 bg-red-100 rounded-lg">
					{error}
				</div>
			)}

			{recommendedOrder.length > 0 && (
				<div className="mt-4">
					<h3 className="text-xl font-semibold text-gray-700">
						Recommended Order:
					</h3>
					<ol className="list-decimal list-inside mt-2 space-y-1">
						{recommendedOrder.map((title) => (
							<li key={title} className="text-gray-800">
								{title}
							</li>
						))}
					</ol>
				</div>
			)}
		</div>
	);
}
