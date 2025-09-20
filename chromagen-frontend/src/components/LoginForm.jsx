// components/LoginForm.jsx - Updated with better styling and error handling
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function LoginForm({ onSwitchToRegister }) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await login({ username, password });
      if (res && res.access) {
        // Success - AuthContext will handle the redirect automatically
        // No need for alert, user will see the main app
      } else {
        setError(res && res.error ? res.error : "Login failed - check your credentials");
      }
    } catch (err) {
      setError("Login error: " + (err.message || "Please try again"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white/60 backdrop-blur-md p-8 rounded-xl shadow-xl fade-in-up">
      <h2 className="text-2xl font-bold mb-6 text-center text-purple-700">Welcome Back</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Username"
            autoFocus
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            disabled={loading}
          />
        </div>
        
        <div className="mb-6">
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-500 text-white p-3 rounded-lg pulse disabled:opacity-50 hover:bg-purple-600 transition-colors"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {onSwitchToRegister && (
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{" "}
            <button
              onClick={onSwitchToRegister}
              className="text-purple-600 hover:text-purple-800 font-semibold"
              disabled={loading}
            >
              Register here
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

export default LoginForm;