import {
	createContext,
	useContext,
	useState,
	useEffect,
	type ReactNode,
} from "react";
import type { IUser, AuthResponse } from "../types/types";
import { login as apiLogin, register as apiRegister } from "../api/apiCalls";
import { getErrorMessage } from "../api/axiosInstance";

interface AuthContextType {
	user: IUser | null;
	token: string | null;
	login: (username: string, password: string) => Promise<AuthResponse>;
	register: (email: string, username: string, password: string) => Promise<any>;
	logout: () => void;
	isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
	const [user, setUser] = useState<IUser | null>(null);
	const [token, setToken] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		try {
			const storedToken = localStorage.getItem("token");
			const storedUser = localStorage.getItem("user");

			if (storedToken && storedUser) {
				setToken(storedToken);
				setUser(JSON.parse(storedUser));
			}
		} catch (error) {
			console.error("Failed to load auth data from storage", error);
			localStorage.clear();
		}
		setIsLoading(false);
	}, []);

	const login = async (username: string, password: string) => {
		try {
			const data = await apiLogin(username, password); // [cite: 12]
			setToken(data.token);
			const userData = { username: data.username, email: data.email };
			setUser(userData);

			localStorage.setItem("token", data.token);
			localStorage.setItem("user", JSON.stringify(userData));
			return data;
		} catch (error) {
			throw new Error(getErrorMessage(error));
		}
	};

	const register = async (
		email: string,
		username: string,
		password: string,
	) => {
		try {
			const data = await apiRegister(email, username, password); // [cite: 8]
			return data;
		} catch (error) {
			throw new Error(getErrorMessage(error));
		}
	};

	const logout = () => {
		setUser(null);
		setToken(null);
		localStorage.removeItem("token");
		localStorage.removeItem("user");
	};

	return (
		<AuthContext.Provider
			value={{ user, token, login, register, logout, isLoading }}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};
