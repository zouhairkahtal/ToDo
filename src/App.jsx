import { useState, useEffect } from "react";
import { loadTasks, saveTasks } from "./utils/localStorage";

function App() {
  const [task, setTask] = useState("");
  const [completed, setCompleted] = useState(() => {
    const completed = loadTasks("completed");
    return completed || [];
  });
  const [tasks, setTasks] = useState(() => {
    const tasks = loadTasks("tasks");

    return tasks || [];
  });

  useEffect(() => {
    saveTasks("tasks", tasks);
    saveTasks("completed", completed);
  }, [tasks, completed]);

  function handleAddTask() {
    if (task.trim().length > 0) {
      setTasks((prevTasks) => [...prevTasks, task]);
      setCompleted((prevCompleted) => [...prevCompleted, false]);
      setTask("");
    }
  }

  function handleDeleteTask(index) {
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));
    setCompleted((prevCompleted) =>
      prevCompleted.filter((_, i) => i !== index),
    );
  }
  function handleCompletedTask(index) {
    setCompleted((prevCompleted) => {
      const newCompleted = [...prevCompleted];
      newCompleted[index] = !newCompleted[index];
      return newCompleted;
    });
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6">
      <div className="glass w-full max-w-lg rounded-[2.5rem] overflow-hidden">
        {/* Header */}
        <div className="p-10 pb-6 text-center">
          <h1 className="text-5xl font-extrabold tracking-tighter bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent italic mb-1">
            Focus
          </h1>
          <p className="text-indigo-200/40 text-xs font-semibold uppercase tracking-[0.3em] mb-8">
            Manage Your Daily Rituals
          </p>

          {/* Input Box */}
          <div className="relative group">
            <input
              type="text"
              placeholder="Add a new task..."
              className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-5 pl-7 pr-32 text-white placeholder:text-indigo-200/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
            />
            <button
              onClick={handleAddTask}
              className="absolute right-2 top-2 bottom-2 px-8 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-500/20 transition-all duration-300 active:scale-95"
            >
              Add
            </button>
          </div>
        </div>

        {/* Task List */}
        <div className="px-10 pb-10">
          <div className="space-y-4 max-h-[450px] overflow-y-auto scrollbar-hide">
            {tasks.length === 0 ? (
              <div className="py-12 text-center text-indigo-200/20 italic font-medium">
                No active tasks... enjoy your peace.
              </div>
            ) : (
              tasks.map((t, index) => (
                <div
                  key={index}
                  className="group flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400 font-black text-sm">
                      {index + 1}
                    </div>
                    <span
                      className={`text-indigo-50/90 font-semibold tracking-tight leading-tight ${
                        completed[index] ? "line-through opacity-50" : ""
                      }`}
                    >
                      {t}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleDeleteTask(index)}
                      className="p-3 text-white/10 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleCompletedTask(index)}
                      className={`p-3 text-white/10 hover:text-green-400 hover:bg-green-400/10 rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100 ${completed[index] ? "text-green-400 bg-green-400/10" : ""}`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Stats */}
          {tasks.length > 0 && (
            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-indigo-200/30">
              <span>
                {tasks.length} {tasks.length === 1 ? "task" : "tasks"} total
              </span>
              <span className="text-green-500/40">Status: Productive</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
