import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
	const [email, setEmail] = useState("");
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [message, setMessage] = useState<string | null>(null);
	const auth = useAuth();
	const navigate = useNavigate();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		setMessage(null);

		try {
			await auth.register(email, username, password); // [cite: 850]
			setMessage("Registration successful! Please log in.");
			setTimeout(() => navigate("/login"), 2000);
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
				<h2 className="text-3xl font-bold text-center text-gray-700">
					Create Account
				</h2>
				{error && (
					<div className="p-3 text-red-800 bg-red-100 rounded-lg whitespace-pre-line">
						{error}
					</div>
				)}
				{message && (
					<div className="p-3 text-green-800 bg-green-100 rounded-lg">
						{message}
					</div>
				)}
				<div>
					<label
						htmlFor="email"
						className="text-sm font-semibold text-gray-600"
					>
						Email
					</label>
					<input
						id="email"
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="your@email.com"
						className="w-full p-3 mt-1 rounded-lg border-2 border-transparent focus:border-purple-400 focus:ring-0 focus:outline-none shadow-sm"
					/>
				</div>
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
						placeholder="Choose a username"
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
						placeholder="Min 6 characters"
						className="w-full p-3 mt-1 rounded-lg border-2 border-transparent focus:border-purple-400 focus:ring-0 focus:outline-none shadow-sm"
					/>
				</div>
				<button
					type="submit"
					className="w-full px-4 py-3 font-semibold text-white bg-purple-500 rounded-lg shadow-md hover:bg-purple-600 transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
				>
					Register
				</button>
				<p className="text-sm text-center text-gray-600">
					Already have an account?{" "}
					<Link
						to="/login"
						className="font-semibold text-purple-600 hover:underline"
					>
						Log In
					</Link>
				</p>
			</form>
		</div>
	);
}
