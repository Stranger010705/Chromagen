// components/RegisterForm.jsx
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function RegisterForm({ onSwitchToLogin }) {
  const { register, login } = useAuth();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student"
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }
    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      // Register the user
      const regRes = await register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        role: formData.role
      });

      if (regRes.error) {
        setError("Registration failed: " + regRes.error);
      } else {
        // Registration successful - auto login
        setError("");
        const loginRes = await login({
          username: formData.username,
          password: formData.password
        });
        
        if (loginRes.error) {
          setError("Registration successful but auto-login failed. Please login manually.");
          // Switch to login form after a delay
          setTimeout(() => {
            if (onSwitchToLogin) onSwitchToLogin();
          }, 2000);
        }
        // If login successful, AuthContext will handle the redirect
      }
    } catch (err) {
      setError("Registration error: " + (err.message || "Please try again"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white/60 backdrop-blur-md p-8 rounded-xl shadow-xl fade-in-up">
      <h2 className="text-2xl font-bold mb-6 text-center text-purple-700">Join ChromaGen</h2>
      
      {error && (
        <div className={`px-4 py-3 rounded mb-4 ${
          error.includes("successful") 
            ? "bg-green-100 border border-green-400 text-green-700"
            : "bg-red-100 border border-red-400 text-red-700"
        }`}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            autoFocus
            required
            value={formData.username}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            disabled={loading}
          />
        </div>

        <div className="mb-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            disabled={loading}
          />
        </div>

        <div className="mb-4">
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            disabled={loading}
          >
            <option value="student">Student</option>
            <option value="professional">Professional</option>
            <option value="designer">Designer</option>
            <option value="developer">Developer</option>
            <option value="artist">Artist</option>
            <option value="ux_ui">UX/UI Designer</option>
            <option value="marketer">Marketer</option>
            <option value="entrepreneur">Entrepreneur</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="mb-4">
          <input
            type="password"
            name="password"
            placeholder="Password (min 6 characters)"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            disabled={loading}
          />
        </div>

        <div className="mb-6">
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white p-3 rounded-lg pulse disabled:opacity-50 hover:bg-green-600 transition-colors"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      {onSwitchToLogin && (
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{" "}
            <button
              onClick={onSwitchToLogin}
              className="text-purple-600 hover:text-purple-800 font-semibold"
              disabled={loading}
            >
              Login here
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

export default RegisterForm;