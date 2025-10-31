import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
	const { user, logout } = useAuth();

	return (
		<nav className="flex items-center justify-between w-full h-full px-6 py-2 rounded-2xl bg-blue-100 shadow-md backdrop-blur-md transition-all duration-300">
			<div className="text-2xl font-bold text-gray-700 tracking-tight">
				project<span className="text-purple-500">Manager</span>
			</div>
			{user && (
				<div className="flex items-center space-x-4">
					<span className="text-gray-700">
						Welcome, <span className="font-semibold">{user.username}</span>
					</span>
					<button
						onClick={logout}
						className="px-4 py-2 font-semibold text-purple-600 bg-white rounded-lg shadow-sm hover:bg-gray-100 transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
					>
						Logout
					</button>
				</div>
			)}
		</nav>
	);
}
