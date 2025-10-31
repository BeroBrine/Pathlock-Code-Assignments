import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Sidebar from "../components/screen/taskScreen/Sidebar";
import { getProjectById } from "../api/apiCalls";
import type { IProject, ITask } from "../types/types";
import AddTask from "../components/screen/taskScreen/AddTask";
import ViewTask from "../components/screen/taskScreen/ViewTask";
import {
	FilterControls,
	type Filter,
} from "../components/screen/taskScreen/FilterControls";
import { getErrorMessage } from "../api/axiosInstance";
import Scheduler from "../components/Scheduler";

const ProjectDetail = () => {
	const { projectId } = useParams<{ projectId: string }>();
	const [project, setProject] = useState<IProject | null>(null);
	const [tasks, setTasks] = useState<ITask[]>([]);
	const [selectedTask, setSelectedTask] = useState<ITask | null>(null);
	const [filter, setFilter] = useState<Filter>("all");
	const [error, setError] = useState<string | null>(null);
	const [showScheduler, setShowScheduler] = useState(false);

	const fetchProject = async () => {
		if (!projectId) return;
		try {
			setError(null);
			const data = await getProjectById(projectId); // [cite: 855]
			setProject(data);
			setTasks(data.tasks); // [cite: 99]
			setSelectedTask(null);
		} catch (err) {
			setError(getErrorMessage(err));
		}
	};

	useEffect(() => {
		fetchProject();
	}, [projectId]);

	const filteredTasks = tasks.filter((task) => {
		if (filter === "active") return !task.isCompleted;
		if (filter === "completed") return task.isCompleted;
		return true; // for all
	}); // [cite: 819]

	if (error) {
		return (
			<div className="p-4 text-red-800 bg-red-100 rounded-lg">
				<p>Error loading project: {error}</p>
				<Link to="/" className="text-purple-700 hover:underline">
					Back to Dashboard
				</Link>
			</div>
		);
	}

	if (!project) {
		return <div>Loading project details...</div>;
	}

	return (
		<div className="flex h-full w-full space-x-5">
			<div className="flex flex-col w-[450px]">
				<Link to="/" className="text-purple-600 hover:underline mb-2">
					&larr; Back to Dashboard
				</Link>
				<h2 className="text-3xl font-bold text-gray-700">{project.title}</h2>
				<p className="text-gray-600 mb-4">{project.description}</p>

				<button
					type="button"
					onClick={() => setShowScheduler(!showScheduler)}
					className="w-full mb-4 px-4 py-2 font-semibold text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600 transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
				>
					{showScheduler ? "Hide" : "Show"} Smart Scheduler
				</button>

				<AddTask
					setTasks={setTasks}
					onRefresh={fetchProject}
					projectId={project.id}
				/>
				<FilterControls
					filter={filter}
					setFilter={setFilter}
					taskCount={filteredTasks.length}
				/>
				<div className="flex flex-col overflow-y-auto h-[60dvh] no-scrollbar space-y-3 mt-3">
					<Sidebar
						setSelectedTask={setSelectedTask}
						tasks={filteredTasks}
						setTasks={setTasks}
						filter={filter}
					/>
				</div>
			</div>
			<div className="w-full flex justify-center items-start h-full overflow-y-auto no-scrollbar">
				{showScheduler ? (
					<Scheduler tasks={tasks} projectId={project.id} />
				) : (
					<ViewTask
						setTasks={setTasks}
						setSelectedTask={setSelectedTask}
						task={selectedTask}
					/>
				)}
			</div>
		</div>
	);
};

export default ProjectDetail;
