// contexts/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { registerUser, loginUser, getProfile, refreshToken } from "../utils/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("chromagen_user")) || null);
  const [token, setToken] = useState(() => localStorage.getItem("chromagen_token") || null);
  const [refreshTokenState, setRefreshTokenState] = useState(() => localStorage.getItem("chromagen_refresh_token") || null);

  // Persist state to localStorage
  useEffect(() => {
    token
      ? localStorage.setItem("chromagen_token", token)
      : localStorage.removeItem("chromagen_token");

    user
      ? localStorage.setItem("chromagen_user", JSON.stringify(user))
      : localStorage.removeItem("chromagen_user");

    refreshTokenState
      ? localStorage.setItem("chromagen_refresh_token", refreshTokenState)
      : localStorage.removeItem("chromagen_refresh_token");
  }, [token, user, refreshTokenState]);

  // ✅ LOGIN: follow server.js logic (login → fetch profile)
const login = async (data) => {
  try {
    // Step 1: Login request
    const res = await loginUser(data);

    if (!res.access || !res.refresh) {
      throw new Error("Invalid login response from server");
    }

    setToken(res.access);
    setRefreshTokenState(res.refresh);

    console.log("✅ Access Token:", res.access);
    console.log("✅ Refresh Token:", res.refresh);

    // Step 2: Fetch profile with access token
    const profile = await getProfile(res.access);
    setUser(profile);
    console.log("✅ Profile Data:", profile);

    return { access: res.access, refresh: res.refresh, profile };
  } catch (err) {
    console.error("❌ Auth failed:", err.message);
    return { error: err.message || "Authentication failed" };
  }
};


  // Register
  const register = async (data) => {
    try {
      const res = await registerUser(data);
      return res;
    } catch (err) {
      return { error: err.message || "Registration failed" };
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    setRefreshTokenState(null);
    localStorage.removeItem("chromagen_token");
    localStorage.removeItem("chromagen_user");
    localStorage.removeItem("chromagen_refresh_token");
  };

  // Manually refresh token
  const handleTokenRefresh = async () => {
    if (!refreshTokenState) {
      logout();
      return null;
    }
    try {
      const response = await refreshToken(refreshTokenState);
      setToken(response.access);
      return response.access;
    } catch (err) {
      console.error("Token refresh failed:", err);
      logout();
      return null;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        register,
        login,
        logout,
        handleTokenRefresh,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
