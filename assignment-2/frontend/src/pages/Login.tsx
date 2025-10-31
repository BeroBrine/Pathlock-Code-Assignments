import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const auth = useAuth();
	const navigate = useNavigate();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		if (!username || !password) {
			setError("Username and Password are required.");
			return;
		}

		try {
			await auth.login(username, password); // [cite: 851]
			navigate("/"); // Redirect to dashboard on success
		} catch (err: any) {
			setError(err.message);
		}
	};

	return (
		<div className="flex items-center justify-center h-full">
			<form
				onSubmit={handleSubmit}
				className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg"
			>
				<h2 className="text-3xl font-bold text-center text-gray-700">Log In</h2>
				{error && (
					<div className="p-3 text-red-800 bg-red-100 rounded-lg">{error}</div>
				)}
				<div>
					<label
						htmlFor="username"
						className="text-sm font-semibold text-gray-600"
					>
						Username
					</label>
					<input
						id="username"
						type="text"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						placeholder="Your username"
						className="w-full p-3 mt-1 rounded-lg border-2 border-transparent focus:border-purple-400 focus:ring-0 focus:outline-none shadow-sm"
					/>
				</div>
				<div>
					<label
						htmlFor="password"
						className="text-sm font-semibold text-gray-600"
					>
						Password
					</label>
					<input
						id="password"
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="Your password"
						className="w-full p-3 mt-1 rounded-lg border-2 border-transparent focus:border-purple-400 focus:ring-0 focus:outline-none shadow-sm"
					/>
				</div>
				<button
					type="submit"
					className="w-full px-4 py-3 font-semibold text-white bg-purple-500 rounded-lg shadow-md hover:bg-purple-600 transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
				>
					Log In
				</button>
				<p className="text-sm text-center text-gray-600">
					Don't have an account?{" "}
					<Link
						to="/register"
						className="font-semibold text-purple-600 hover:underline"
					>
						Register
					</Link>
				</p>
			</form>
		</div>
	);
}
