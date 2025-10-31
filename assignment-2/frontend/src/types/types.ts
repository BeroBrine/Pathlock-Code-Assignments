export interface AuthResponse {
	token: string;
	username: string;
	email: string;
}

export interface IUser {
	username: string;
	email: string;
}

export interface ITask {
	id: string;
	title: string;
	dueDate: string | null;
	isCompleted: boolean;
	projectId: string;
}

export interface IProject {
	id: string;
	title: string;
	description: string | null;
	creationDate: string;
	tasks: ITask[];
}

export interface ITaskUpdate {
	title: string;
	dueDate: string | null;
	isCompleted: boolean;
}

export interface SchedulerTaskDto {
	title: string;
	estimatedHours: number;
	dueDate: string | null;
	dependencies: string[];
}

export interface SchedulerResponseDto {
	recommendedOrder: string[];
}
