import { useState } from "react";
import { User, Mail, CreditCard, Lock, Eye, EyeOff, Send, CheckCircle2 } from "lucide-react";

const UserForm = () => {
  // Form ka data handle karne ke liye state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    id: "",
    password: ""
  });

  // Errors aur UI states
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Jaise hi user type kare, error hata do (Better UX)
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  // Validation Logic
  const validate = () => {
    let tempErrors = {};
    
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    // Strict Email Regex
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!formData.id.trim()) tempErrors.id = "User ID is required";
    
    if (!formData.password) {
      tempErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(null); // Reset previous submission

    if (validate()) {
      
      setSubmittedData(formData);
      setFormData({ name: "", email: "", id: "", password: "" });
      setErrors({});
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        
        {/* Form Header */}
        <div className="bg-slate-50 p-8 border-b border-slate-100 text-center">
          <h2 className="text-2xl font-bold text-slate-800">Create Account</h2>
          <p className="text-slate-500 text-sm mt-1">Enter your details to register</p>
        </div>

        {/* The Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          
          {/* Name Field */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition-all ${
                  errors.name ? "border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30" : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                }`}
                placeholder="John Doe"
              />
            </div>
            {errors.name && <p className="text-xs text-red-500 font-medium ml-1">{errors.name}</p>}
          </div>

          {/* Email Field */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition-all ${
                  errors.email ? "border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30" : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                }`}
                placeholder="john@example.com"
              />
            </div>
            {errors.email && <p className="text-xs text-red-500 font-medium ml-1">{errors.email}</p>}
          </div>

          {/* ID Field */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">User ID</label>
            <div className="relative">
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
                className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition-all ${
                  errors.id ? "border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30" : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                }`}
                placeholder="EMP-12345"
              />
            </div>
            {errors.id && <p className="text-xs text-red-500 font-medium ml-1">{errors.id}</p>}
          </div>

          {/* Password Field with Show/Hide */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full pl-11 pr-12 py-3 rounded-xl border outline-none transition-all ${
                  errors.password ? "border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30" : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                }`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500 font-medium ml-1">{errors.password}</p>}
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2 mt-4"
          >
            <Send size={18} /> Register Now
          </button>
        </form>
      </div>

      {/* Submission Result Card */}
      {submittedData && (
        <div className="mt-8 bg-emerald-50 border border-emerald-100 rounded-3xl p-6 shadow-sm animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-100 rounded-full text-emerald-600">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-emerald-800">Registration Successful</h3>
              <p className="text-emerald-600 text-sm">Here is the data we captured:</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 border border-emerald-100/50 space-y-2 text-sm text-slate-600 shadow-sm">
            <div className="flex justify-between border-b border-slate-50 pb-2">
              <span className="font-semibold text-slate-400">Name:</span>
              <span className="font-medium text-slate-800">{submittedData.name}</span>
            </div>
            <div className="flex justify-between border-b border-slate-50 pb-2">
              <span className="font-semibold text-slate-400">Email:</span>
              <span className="font-medium text-slate-800">{submittedData.email}</span>
            </div>
            <div className="flex justify-between border-b border-slate-50 pb-2">
              <span className="font-semibold text-slate-400">User ID:</span>
              <span className="font-medium text-slate-800">{submittedData.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-slate-400">Password:</span>
              <span className="font-medium text-slate-800 font-mono">
                {showPassword ? submittedData.password : "••••••••"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserForm;