import { useState } from "react";
import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Forms/UserForm";
import MultiProgressBar from "./components/Progress/MultiProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";
import { CheckSquare, FormInput, BarChart3, Timer, Search } from "lucide-react";

function App() {
  // State to manage active sidebar tab
  const [activeTab, setActiveTab] = useState(0);

  // Configuration for sidebar tabs and components
  const tabs = [
    { name: "Task 1: Todo App", icon: CheckSquare, component: <TodoApp /> },
    { name: "Task 2: Forms", icon: FormInput, component: <UserForm /> },
    { name: "Task 3: Progress", icon: BarChart3, component: <MultiProgressBar /> },
    { name: "Task 4: Timer", icon: Timer, component: <CountdownTimer /> },
    { name: "Task 5: Search", icon: Search, component: <SearchList /> },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* Sidebar Navigation */}
      <aside className="w-20 lg:w-72 bg-slate-900 text-white flex flex-col fixed h-full z-10 transition-all shadow-2xl">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold hidden lg:block bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Vasundhara Geo
          </h1>
          <span className="lg:hidden font-bold text-xl text-indigo-400">VG</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
                activeTab === index 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/50" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <tab.icon size={22} className={activeTab === index ? "animate-pulse" : "group-hover:scale-110 transition-transform"} />
              <span className="hidden lg:block font-medium">{tab.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800 text-slate-500 text-xs hidden lg:block">
          <p>Internship Assignment</p>
          <p>© 2026 Candidate Submission</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-20 lg:ml-72 p-4 lg:p-12 overflow-y-auto">
         <div className="max-w-5xl mx-auto animate-in fade-in duration-700">
            {/* Header */}
            <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-slate-800">{tabs[activeTab].name}</h2>
                <p className="text-slate-500 mt-2">Implementation of Assignment Requirement</p>
              </div>
              <div className="px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200 text-sm font-semibold text-slate-600">
                React + Tailwind
              </div>
            </header>
            
            {/* Active Component Render */}
            {tabs[activeTab].component}
         </div>
      </main>
    </div>
  );
}

export default App;