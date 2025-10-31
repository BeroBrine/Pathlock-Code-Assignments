import axios from "axios";

const API_URL = "http://localhost:5195";

export const axiosInstance = axios.create({
	baseURL: API_URL,
});

axiosInstance.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem("token");
		if (token) {
			//
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	},
);

// Helper to get error messages from backend responses
export const getErrorMessage = (error: unknown): string => {
	if (axios.isAxiosError(error)) {
		if (error.response?.data?.errors) {
			return Object.values(error.response.data.errors)
				.flat()
				.map((err: any) => err.description || "An error occurred.")
				.join("\n");
		}
		if (error.response?.data?.message) {
			return "An error occurred: Check The backend";
		}
		if (typeof error.response?.data === "string") {
			return error.response.data;
		}
	}
	return "An unknown error occurred. Please try again.";
};
