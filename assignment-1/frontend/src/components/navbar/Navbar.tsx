export default function Navbar() {
	return (
		<nav className="flex items-center justify-between w-full h-full px-6 py-2 rounded-2xl bg-blue-100 shadow-md backdrop-blur-md transition-all duration-300">
			<div className="text-2xl font-bold text-gray-700 tracking-tight">
				task<span className="text-purple-500">Manager</span>
			</div>
		</nav>
	);
}
