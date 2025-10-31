import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { IProject } from "../types/types";
import { getProjects, createProject, deleteProject } from "../api/apiCalls";
import { getErrorMessage } from "../api/axiosInstance";

export default function Dashboard() {
	const [projects, setProjects] = useState<IProject[]>([]);
	const [newTitle, setNewTitle] = useState("");
	const [newDesc, setNewDesc] = useState("");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const fetchProjects = async () => {
		try {
			setLoading(true);
			const data = await getProjects();
			setProjects(data);
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchProjects();
	}, []);

	const handleCreateProject = async (e: React.FormEvent) => {
		e.preventDefault();
		if (newTitle.trim() === "") return;

		try {
			const newProject = await createProject(newTitle, newDesc); // [cite: 854]
			setProjects([newProject, ...projects]);
			setNewTitle("");
			setNewDesc("");
		} catch (err) {
			setError(getErrorMessage(err));
		}
	};

	const handleDeleteProject = async (id: string) => {
		if (window.confirm("Are you sure you want to delete this project?")) {
			try {
				await deleteProject(id); // [cite: 856]
				setProjects(projects.filter((p) => p.id !== id));
			} catch (err) {
				setError(getErrorMessage(err));
			}
		}
	};

	if (loading) return <div>Loading projects...</div>;

	return (
		<div className="flex h-full w-full space-x-5">
			{/* Create Project Form */}
			<div className="w-1/3 p-4 bg-white rounded-xl shadow-md">
				<h2 className="text-2xl font-bold text-gray-700 mb-4">
					Create New Project
				</h2>
				{error && (
					<div className="p-3 mb-4 text-red-800 bg-red-100 rounded-lg">
						{error}
					</div>
				)}
				<form onSubmit={handleCreateProject} className="space-y-4">
					<input
						type="text"
						value={newTitle}
						onChange={(e) => setNewTitle(e.target.value)}
						placeholder="Project Title"
						required
						minLength={3} // [cite: 833]
						className="w-full p-3 rounded-lg border-2 border-transparent focus:border-purple-400 focus:ring-0 focus:outline-none shadow-sm"
					/>
					<textarea
						value={newDesc}
						onChange={(e) => setNewDesc(e.target.value)}
						placeholder="Optional: Project Description"
						maxLength={500} // [cite: 834]
						rows={4}
						className="w-full p-3 rounded-lg border-2 border-transparent focus:border-purple-400 focus:ring-0 focus:outline-none shadow-sm"
					/>
					<button
						type="submit"
						className="w-full px-4 py-3 font-semibold text-white bg-purple-500 rounded-lg shadow-md hover:bg-purple-600 transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
					>
						Create Project
					</button>
				</form>
			</div>

			{/* Projects List */}
			<div className="w-2/3 h-full overflow-y-auto no-scrollbar pr-2">
				<h2 className="text-2xl font-bold text-gray-700 mb-4">Your Projects</h2>
				<div className="space-y-3">
					{projects.length === 0 && !loading && (
						<p className="text-gray-500">
							You don't have any projects yet. Create one to get started!
						</p>
					)}
					{projects.map((project) => (
						<div
							key={project.id}
							className="flex items-center justify-between p-4 bg-white rounded-xl shadow-md transition-all duration-300 hover:shadow-lg w-full"
						>
							<Link to={`/project/${project.id}`} className="flex-grow">
								<h3 className="text-lg font-semibold text-purple-700">
									{project.title}
								</h3>
								<p className="text-gray-600">{project.description}</p>
								<span className="text-sm text-gray-400">
									Tasks: {project.tasks.length}
								</span>
							</Link>
							<button
								onClick={() => handleDeleteProject(project.id)}
								className="text-gray-400 hover:text-pink-500 transition-colors ml-4"
							>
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
					))}
				</div>
			</div>
		</div>
	);
}
