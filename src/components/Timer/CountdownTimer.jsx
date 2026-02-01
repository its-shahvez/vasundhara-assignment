import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Timer, History } from "lucide-react";

const CountdownTimer = () => {
  // --- STATE INITIALIZATION (LAZY LOAD) ---
  
  
  const [inputTime, setInputTime] = useState(() => {
    const saved = localStorage.getItem("vasundhara-timer");
    return saved ? JSON.parse(saved).savedInputTime : 10;
  });

  const [status, setStatus] = useState(() => {
    const saved = localStorage.getItem("vasundhara-timer");
    if (saved) {
      const { savedStatus, savedTimeLeft, lastTimestamp } = JSON.parse(saved);
     
      if (savedStatus === "Running") {
        const elapsed = Date.now() - lastTimestamp;
        const remaining = savedTimeLeft - elapsed;
        return remaining > 0 ? "Running" : "Completed";
      }
      return savedStatus;
    }
    return "Idle";
  });

  const [timeLeft, setTimeLeft] = useState(() => {
    const saved = localStorage.getItem("vasundhara-timer");
    if (saved) {
      const { savedStatus, savedTimeLeft, lastTimestamp } = JSON.parse(saved);
      if (savedStatus === "Running") {
        const elapsed = Date.now() - lastTimestamp;
        return Math.max(0, savedTimeLeft - elapsed);
      }
      return savedTimeLeft;
    }
    return 10000; // Default 10 sec in ms
  });

  const timerRef = useRef(null);

  // --- SAVE TO STORAGE (every 10 sec)
  useEffect(() => {
    const dataToSave = {
      savedTimeLeft: timeLeft,
      savedStatus: status,
      lastTimestamp: Date.now(),
      savedInputTime: inputTime
    };
    localStorage.setItem("vasundhara-timer", JSON.stringify(dataToSave));
  }, [timeLeft, status, inputTime]);

  // --- INTERVAL LOGIC ---
  useEffect(() => {
    if (status === "Running" && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 10) {
            clearInterval(timerRef.current);
            setStatus("Completed");
            return 0;
          }
          return prev - 10;
        });
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [status]); 

  // --- HANDLERS ---
  const handleStart = () => {
    if (status === "Idle" || status === "Completed") {
      setTimeLeft(inputTime * 1000);
    }
    setStatus("Running");
  };

  const handlePause = () => setStatus("Paused");

  const handleReset = () => {
    setStatus("Idle");
    setTimeLeft(inputTime * 1000);
  };

  const handleInputChange = (e) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val) && val > 0) {
      setInputTime(val);
      if (status === "Idle") setTimeLeft(val * 1000);
    }
  };

  // Helper for Formatting
  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-slate-900 text-white rounded-[2.5rem] shadow-2xl border-4 border-slate-800 overflow-hidden relative">
        
        {/* Top Glow Bar */}
        <div className={`absolute top-0 left-0 w-full h-1.5 transition-all duration-500 ${
          status === "Running" ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" :
          status === "Completed" ? "bg-red-500" : "bg-slate-700"
        }`} />

        <div className="p-10 text-center space-y-8">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-bold tracking-widest uppercase flex items-center gap-2">
              <Timer size={14} /> Smart Timer
            </span>
            <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
               status === "Running" ? "bg-emerald-500/20 text-emerald-400" :
               status === "Paused" ? "bg-amber-500/20 text-amber-400" :
               "bg-slate-700 text-slate-400"
            }`}>
              {status}
            </span>
          </div>

          <div className="relative py-4">
            <div className={`text-6xl font-mono font-bold tracking-tighter tabular-nums transition-colors duration-300 ${
              status === "Completed" ? "text-red-500 animate-pulse" : "text-white"
            }`}>
              {status === "Completed" ? "00:00.00" : formatTime(timeLeft)}
            </div>
            {status === "Completed" && (
               <div className="absolute -bottom-4 left-0 w-full text-center text-sm text-red-400 font-bold uppercase tracking-widest">
                 Time's Up!
               </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-3 bg-slate-800/50 p-2 rounded-xl border border-slate-700">
            <label className="text-xs text-slate-400 font-medium">Set Seconds:</label>
            <input 
              type="number" 
              value={inputTime}
              onChange={handleInputChange}
              disabled={status === "Running" || status === "Paused"}
              className="w-16 bg-slate-700 text-white border border-slate-600 rounded-lg px-2 py-1 text-center font-bold focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-50"
            />
          </div>

          <div className="flex justify-center gap-4 pt-2">
             {status !== "Running" && status !== "Completed" && (
               <button onClick={handleStart} className="w-16 h-16 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-900/50 transition-all hover:scale-105 active:scale-95">
                 <Play fill="currentColor" size={28} />
               </button>
             )}

             {status === "Running" && (
               <button onClick={handlePause} className="w-16 h-16 rounded-2xl bg-amber-500 hover:bg-amber-400 text-white flex items-center justify-center shadow-lg shadow-amber-900/50 transition-all hover:scale-105 active:scale-95">
                 <Pause fill="currentColor" size={28} />
               </button>
             )}

             <button onClick={handleReset} className="w-16 h-16 rounded-2xl bg-slate-700 hover:bg-slate-600 text-slate-300 flex items-center justify-center transition-all hover:scale-105 active:scale-95">
               <RotateCcw size={24} />
             </button>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-6 text-slate-400 text-xs flex items-center justify-center gap-2">
        <History size={12} />
        <span>Persistence Active: Refreshes handled automatically</span>
      </div>
    </div>
  );
};

export default CountdownTimer;