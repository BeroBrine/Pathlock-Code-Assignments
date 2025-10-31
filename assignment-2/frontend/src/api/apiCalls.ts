import type {
	AuthResponse,
	IProject,
	ITask,
	ITaskUpdate,
	SchedulerTaskDto,
	SchedulerResponseDto,
} from "../types/types";
import { axiosInstance } from "./axiosInstance";

// --- Auth Controller ---

/**
 * Logs in a user.
 * POST /api/auth/login
 */
export const login = async (
	username: string,
	password: string,
): Promise<AuthResponse> => {
	const response = await axiosInstance.post<AuthResponse>("/api/auth/login", {
		username,
		password,
	}); //
	return response.data;
};

/**
 * Registers a new user.
 * POST /api/auth/register
 */
export const register = async (
	email: string,
	username: string,
	password: string,
) => {
	const response = await axiosInstance.post("/api/auth/register", {
		email,
		username,
		password,
	}); //
	return response.data;
};

// --- Projects Controller ---

/**
 * Fetches all projects for the authenticated user.
 * GET /api/projects
 */
export const getProjects = async (): Promise<IProject[]> => {
	const response = await axiosInstance.get<IProject[]>("/api/projects"); //
	return response.data;
};

/**
 * Fetches a single project by its ID.
 * GET /api/projects/{id}
 */
export const getProjectById = async (id: string): Promise<IProject> => {
	const response = await axiosInstance.get<IProject>(`/api/projects/${id}`); //
	return response.data;
};

/**
 * Creates a new project.
 * POST /api/projects
 */
export const createProject = async (
	title: string,
	description: string | null,
): Promise<IProject> => {
	const response = await axiosInstance.post<IProject>("/api/projects", {
		title,
		description,
	}); //
	return response.data;
};

/**
 * Deletes a project by its ID.
 * DELETE /api/projects/{id}
 */
export const deleteProject = async (id: string): Promise<void> => {
	await axiosInstance.delete(`/api/projects/${id}`); //
};

/**
 * Creates a new task within a specific project.
 * POST /api/projects/{projectId}/tasks
 */
export const createTask = async (
	projectId: string,
	title: string,
	dueDate: string | null,
): Promise<ITask> => {
	const response = await axiosInstance.post<ITask>(
		`/api/projects/${projectId}/tasks`,
		{ title, dueDate },
	); //
	return response.data;
};

/**
 * Calls the Smart Scheduler for a project.
 * POST /api/projects/{projectId}/schedule
 */
export const scheduleTasks = async (
	projectId: string,
	tasks: SchedulerTaskDto[],
): Promise<SchedulerResponseDto> => {
	const response = await axiosInstance.post<SchedulerResponseDto>(
		`/api/projects/${projectId}/schedule`,
		{ tasks },
	); //
	return response.data;
};

// --- Tasks Controller ---

/**
 * Updates an existing task.
 * PUT /api/tasks/{taskId}
 */
export const updateTask = async (
	taskId: string,
	taskData: ITaskUpdate,
): Promise<void> => {
	await axiosInstance.put(`/api/tasks/${taskId}`, taskData); //
};

/**
 * Deletes a task by its ID.
 * DELETE /api/tasks/{taskId}
 */
export const deleteTask = async (taskId: string): Promise<void> => {
	await axiosInstance.delete(`/api/tasks/${taskId}`); //
};
