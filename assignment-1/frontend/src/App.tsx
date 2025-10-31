import Navbar from "./components/navbar/Navbar";
import TaskScreen from "./components/screen/taskScreen/TaskScreen";

function App() {
	return (
		<div className="flex flex-col px-2 py-2 space-y-4 h-screen w-screen bg-linear-to-r from-pink-100 via-purple-100 to-blue-100">
			<div className="h-[10%] w-full">
				<Navbar />
			</div>
			<div className="px-3 py-3 rounded-2xl bg-white/50 shadow-lg border border-white/70 backdrop-blur-sm">
				<TaskScreen />
			</div>
		</div>
	);
}

export default App;
