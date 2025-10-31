import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProjectDetail from "./pages/ProjectDetail";

function App() {
	return (
		<div className="flex flex-col px-2 py-2 space-y-4 h-screen w-screen bg-linear-to-r from-pink-100 via-purple-100 to-blue-100">
			<div className="h-[10%] w-full">
				<Navbar />
			</div>
			<div className="px-3 py-3 rounded-2xl bg-white/50 shadow-lg border border-white/70 backdrop-blur-sm h-[88%]">
				<Routes>
					<Route path="/login" element={<Login />} />
					<Route path="/register" element={<Register />} />

					<Route
						path="/"
						element={
							<ProtectedRoute>
								<Dashboard />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/project/:projectId"
						element={
							<ProtectedRoute>
								<ProjectDetail />
							</ProtectedRoute>
						}
					/>
				</Routes>
			</div>
		</div>
	);
}

export default App;
