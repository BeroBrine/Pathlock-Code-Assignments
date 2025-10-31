import type { ITask } from "../types/types";
import axiosInstance from "./axiosInstance";

export const getTasks = async () => {
	try {
		const response = await axiosInstance.get("tasks");
		return { data: response.data as ITask[], error: null };
	} catch (error) {
		console.error("Failed to fetch ", error);
		return { data: null, error: null };
	}
};

export const addTask = async (description: string) => {
	try {
		const taskPayload = { description: description, isCompleted: false };

		const response = await axiosInstance.post("tasks", taskPayload);
		return { data: response.data, error: null };
	} catch (error) {
		console.error("Failed to post ", error);
		return { data: null, error: error };
	}
};

export const updateTask = async (task: ITask) => {
	try {
		const taskPayload = {
			id: task.id,
			description: task.description,
			isCompleted: task.isCompleted,
		};

		const response = await axiosInstance.put(`tasks/${task.id}`, taskPayload);

		return { data: response.data, error: null };
	} catch (error) {
		console.error("Failed to update task ", error);
		return { data: null, error: error };
	}
};

export const deleteTask = async (id: string) => {
	try {
		await axiosInstance.delete(`/tasks/${id}`);
		return { data: 200, error: null };
	} catch (error) {
		console.error("Failed to delete task ", error);
		return { data: null, error: error };
	}
};
