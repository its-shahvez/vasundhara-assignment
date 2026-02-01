import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import { Trash2, CheckCircle, Circle, Plus, ListTodo } from "lucide-react";

const TodoApp = () => {
  // Local storage hook use kar rahe hain taaki refresh karne par data na ude
  const [tasks, setTasks] = useLocalStorage("vasundhara-tasks", []);
  
  const [inputValue, setInputValue] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");

  // Naya task add karne ka logic
  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return; // Khali task add nahi karenge

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      priority,
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  // Task ko complete/incomplete mark karna
  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // Task delete karna
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Filters ke hisaab se list dikhana
  const filteredTasks = tasks.filter(task => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  // Priority ke hisaab se colors set karna
  const getPriorityColor = (p) => {
    if (p === "High") return "bg-red-100 text-red-600 border-red-200";
    if (p === "Medium") return "bg-orange-100 text-orange-600 border-orange-200";
    return "bg-green-100 text-green-600 border-green-200";
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-slate-50 p-8 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-200">
              <ListTodo size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Task Manager</h2>
          </div>

          {/* Input Form */}
          <form onSubmit={addTask} className="flex gap-3">
            <input
              type="text"
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="What needs to be done?"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              className="px-4 py-3 rounded-xl border border-slate-200 bg-white cursor-pointer hover:border-indigo-500 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button 
              type="submit" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-medium transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95"
            >
              <Plus size={20} /> <span className="hidden sm:inline">Add</span>
            </button>
          </form>
        </div>

        {/* Filters and List */}
        <div className="p-8">
          {/* Filter Buttons */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {["All", "Active", "Completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                  filter === f 
                  ? "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Task List */}
          <div className="space-y-3">
            {filteredTasks.length === 0 && (
              <div className="text-center py-12 text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
                <p>No tasks found via filter "{filter}"</p>
              </div>
            )}
            
            {filteredTasks.map((task) => (
              <div 
                key={task.id} 
                className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                  task.completed 
                    ? "bg-slate-50 border-slate-100 opacity-60" 
                    : "bg-white border-slate-100 hover:border-indigo-200 hover:shadow-md"
                }`}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <button 
                    onClick={() => toggleComplete(task.id)} 
                    className={`transition-colors flex-shrink-0 ${
                      task.completed ? "text-emerald-500" : "text-slate-300 hover:text-indigo-600"
                    }`}
                  >
                    {task.completed ? <CheckCircle className="fill-current" /> : <Circle />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <p className={`truncate font-medium ${task.completed ? "line-through text-slate-400" : "text-slate-700"}`}>
                      {task.text}
                    </p>
                  </div>

                  <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full border flex-shrink-0 ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>

                <button 
                  onClick={() => deleteTask(task.id)} 
                  className="ml-3 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  title="Delete Task"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default TodoApp;