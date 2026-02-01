import { useState } from "react";
import { Search, Users, Ghost } from "lucide-react";

// Mock data for the directory
const NAMES = [
  "Vasundhara Geo", 
  "React Developer", 
  "Tailwind CSS Master", 
  "Frontend Engineering", 
  "JavaScript Expert", 
  "TypeScript Wizard", 
  "Web Performance", 
  "UI/UX Design Principle",
  "Full Stack Developer",
  "Backend Architecture",
  "Cloud Infrastructure",
  "Data Visualization"
];

const SearchList = () => {
  const [query, setQuery] = useState("");

  /**
   * Highlights the matching part of the text.
   * Splits the text based on the query regex and wraps matches in a span.
   */
  const getHighlightedText = (text, highlight) => {
    // If search is empty, return original text
    if (!highlight.trim()) return text;

    // Create a regular expression for global, case-insensitive matching
    const regex = new RegExp(`(${highlight})`, "gi");
    
    // Split text by the regex, capturing the delimiter (the matched part)
    const parts = text.split(regex);
    
    return (
      <span>
        {parts.map((part, i) =>
          // Check if the current part matches the highlight string (ignoring case)
          part.toLowerCase() === highlight.toLowerCase() ? (
            <span 
              key={i} 
              className="bg-yellow-300 text-slate-900 px-1 rounded-sm font-bold shadow-sm"
            >
              {part}
            </span>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  // Filter the list based on the search query
  const filteredNames = NAMES.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        
        {/* Search Header Section */}
        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <Users size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Team Directory</h2>
          </div>

          <div className="relative group">
            {/* Search Icon */}
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
            
            {/* Input Field */}
            <input
              type="text"
              placeholder="Search by role or name..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all bg-white shadow-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Result Count Badge */}
          <div className="mt-4 flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>Live Results</span>
            <span className={`px-2 py-1 rounded-md transition-all ${
              filteredNames.length > 0 ? "bg-indigo-100 text-indigo-600" : "bg-slate-200 text-slate-500"
            }`}>
              {filteredNames.length} Found
            </span>
          </div>
        </div>

        {/* Results List Section */}
        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
          {filteredNames.length > 0 ? (
            <ul className="divide-y divide-slate-50">
              {filteredNames.map((name, index) => (
                <li 
                  key={index} 
                  className="px-8 py-5 hover:bg-slate-50 transition-colors cursor-default text-slate-700 font-medium flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                  {getHighlightedText(name, query)}
                </li>
              ))}
            </ul>
          ) : (
            // Empty State
            <div className="p-12 text-center text-slate-400 flex flex-col items-center animate-in zoom-in-95">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Ghost size={32} className="opacity-40" />
              </div>
              <p className="text-lg font-medium text-slate-600">No matches found</p>
              <p className="text-sm">Try searching for "React" or "Design"</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default SearchList;