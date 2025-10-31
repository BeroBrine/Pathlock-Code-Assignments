import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { getTasks } from "../../../api/apiCalls";
import type { ITask } from "../../../types/types";
import AddTask from "./AddTask";
import ViewTask from "./ViewTask";
import { FilterControls, type Filter } from "./FilterControls";

const LOCAL_STORAGE_KEY = "tasks";

const getInitialTasks = (): ITask[] => {
	const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
	if (localData) {
		try {
			const parsedTasks = JSON.parse(localData);
			if (Array.isArray(parsedTasks)) {
				return parsedTasks;
			}
		} catch (e) {
			console.error("Failed to parse tasks from localStorage", e);
			return [];
		}
	}
	return [];
};

const TaskScreen = () => {
	const [tasks, setTasks] = useState<ITask[]>(getInitialTasks);
	const [selectedTask, setSelectedTask] = useState<ITask | null>(null);
	const [filter, setFilter] = useState<Filter>("all");

	useEffect(() => {
		if (tasks.length === 0) {
			console.log("No tasks in localStorage, fetching from API...");
			(async () => {
				const fetchedTasks = await getTasks();
				if (!fetchedTasks.data || fetchedTasks.error) {
					throw Error(String(fetchedTasks.error));
				}
				setTasks(fetchedTasks.data);
			})();
		} else {
			console.log("Loaded tasks from localStorage");
		}
	}, []);

	useEffect(() => {
		console.log("Saving tasks to localStorage");
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
	}, [tasks]);

	const handleRefresh = async () => {
		console.log("Refreshing tasks from API...");
		try {
			const fetchedTasks = await getTasks();
			if (fetchedTasks.error) {
				throw Error(String(fetchedTasks.error));
			}
			if (fetchedTasks.data) {
				console.log("Successfully fetched new tasks.");
				setTasks(fetchedTasks.data);
				setSelectedTask(null);
			}
		} catch (error) {
			console.error("Failed to refresh tasks:", error);
		}
	};

	const filteredTasks = tasks.filter((task) => {
		if (filter === "active") return !task.isCompleted;
		if (filter === "completed") return task.isCompleted;
		return true; // for all
	});

	return (
		<div className="flex h-full w-full space-x-5">
			<div className="flex flex-col">
				<AddTask setTasks={setTasks} onRefresh={handleRefresh} />
				<FilterControls
					filter={filter}
					setFilter={setFilter}
					taskCount={filteredTasks.length}
				/>
				<div className="flex flex-col w-[35dvh] overflow-y-auto h-[80dvh] no-scrollbar space-y-3 mt-3">
					<Sidebar
						setSelectedTask={setSelectedTask}
						tasks={filteredTasks}
						setTasks={setTasks}
						filter={filter}
					/>
				</div>
			</div>
			<div className="w-full flex justify-center items-center h-full">
				<ViewTask
					setTasks={setTasks}
					setSelectedTask={setSelectedTask}
					task={selectedTask}
				/>
			</div>
		</div>
	);
};

export default TaskScreen;
