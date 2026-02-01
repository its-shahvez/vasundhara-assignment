import { useState } from "react";
import { BarChart3, Plus, X, RefreshCcw } from "lucide-react";

const MultiProgressBar = () => {
  // Default 3 inputs 
  const [inputs, setInputs] = useState([45, 10, 80]);

  // Input value change handle
  const handleInputChange = (index, val) => {
    let numericValue = Number(val);
    
    // Validation: 
    if (numericValue > 100) numericValue = 100;
    if (numericValue < 0) numericValue = 0;

    const newInputs = [...inputs];
    newInputs[index] = numericValue;
    setInputs(newInputs);
  };

  // Naya metric add 
  const addInput = () => setInputs([...inputs, 0]);

  // Metric remove 
  const removeInput = (index) => setInputs(inputs.filter((_, i) => i !== index));

  
  const resetAll = () => setInputs(inputs.map(() => 0));

  
  const total = inputs.reduce((acc, curr) => acc + curr, 0);
  const average = inputs.length > 0 ? Math.round(total / inputs.length) : 0;

  // Color logic (Task requirement)
  const getColor = (val) => {
    if (val < 40) return "bg-red-500 shadow-red-500/40";
    if (val < 70) return "bg-amber-500 shadow-amber-500/40";
    return "bg-emerald-500 shadow-emerald-500/40";
  };

  const getTextColor = (val) => {
    if (val < 40) return "text-red-600";
    if (val < 70) return "text-amber-600";
    return "text-emerald-600";
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-50 p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 className="text-indigo-600" /> Performance Metrics
            </h2>
            <p className="text-slate-500 text-sm mt-1">Track progress across multiple goals</p>
          </div>
          <button 
            onClick={resetAll}
            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all"
            title="Reset All"
          >
            <RefreshCcw size={20} />
          </button>
        </div>

        <div className="p-8">
          {/* Main Master Bar */}
          <div className="mb-12 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
            <div className="flex justify-between items-end mb-4">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overall Score</span>
                <div className={`text-4xl font-bold mt-1 transition-colors duration-500 ${getTextColor(average)}`}>
                  {average}%
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-medium text-slate-400">Status</span>
                <div className="font-semibold text-slate-700">
                  {average < 40 ? "Needs Improvement" : average < 70 ? "Good Progress" : "Excellent"}
                </div>
              </div>
            </div>
            
            <div className="h-8 w-full bg-slate-200 rounded-full overflow-hidden p-1.5 shadow-inner">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out shadow-lg relative ${getColor(average)}`} 
                style={{ width: `${average}%` }}
              >
                {/* Shine effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50"></div>
              </div>
            </div>
          </div>

          {/* Sub Bars List */}
          <div className="space-y-6">
            {inputs.map((val, index) => (
              <div key={index} className="group animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex items-end gap-4 mb-2">
                  <span className="text-sm font-bold text-slate-700 w-20">Metric {index + 1}</span>
                  <span className="text-xs font-semibold text-slate-400 ml-auto">{val}%</span>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* Slider Input */}
                  <div className="flex-1 h-10 bg-slate-100 rounded-xl overflow-hidden relative group-hover:ring-2 ring-indigo-100 transition-all">
                    <div 
                      className={`absolute top-0 left-0 h-full transition-all duration-300 opacity-20 ${getColor(val)}`}
                      style={{ width: `${val}%` }}
                    />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={val}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                      className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex items-center px-4">
                      <div 
                        className={`h-2 rounded-full flex-1 bg-slate-200 overflow-hidden`}
                      >
                         <div 
                            className={`h-full transition-all duration-300 ${getColor(val).split(' ')[0]}`}
                            style={{ width: `${val}%` }}
                          />
                      </div>
                    </div>
                  </div>

                  {/* Manual Number Input */}
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    className="w-16 px-2 py-2 border border-slate-200 rounded-lg text-center font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                  
                  {/* Delete Button (Only if more than 1 item) */}
                  <button 
                    onClick={() => removeInput(index)}
                    disabled={inputs.length === 1}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-0"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Button */}
          <button 
            onClick={addInput}
            className="mt-8 w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 font-bold hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all flex items-center justify-center gap-2"
          >
            <Plus size={20} /> Add Another Metric
          </button>
        </div>
      </div>
    </div>
  );
};

export default MultiProgressBar;