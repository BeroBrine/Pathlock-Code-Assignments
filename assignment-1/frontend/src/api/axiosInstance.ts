import axios from "axios";

const API_BASE_URL = "http://localhost:5226/api";
console.log("API_BASE_URL:", API_BASE_URL);

const axiosInstance = axios.create({
	baseURL: API_BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

export default axiosInstance;
