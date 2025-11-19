import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }
    // TODO: Authenticate user
    alert("Login successful!");
    navigate("/"); // Redirect to home after login
  };

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">Login</h1>
      <form className="bg-blue-50 p-6 rounded shadow-sm space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-blue-700 font-semibold mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-300"
          />
        </div>
        <div>
          <label className="block text-blue-700 font-semibold mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-300"
          />
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700 transition">
          Login
        </button>
        <p className="text-sm text-blue-700 mt-2 text-center">
          Don't have an account? <span className="text-blue-600 hover:underline cursor-pointer" onClick={() => navigate("/signup")}>Sign Up</span>
        </p>
      </form>
    </div>
  );
}
