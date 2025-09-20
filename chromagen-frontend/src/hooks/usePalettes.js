// hooks/usePalettes.js
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import {
  createPaletteFromDescription,
  createPaletteFromImage,
  getUserPalettes,
} from "../utils/api";

export const usePalettes = () => {
  const { token } = useAuth();
  const [palettes, setPalettes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // === Fetch user's palettes ===
  const fetchPalettes = async () => {
    if (!token) {
      console.log("⏩ No token, skipping fetchPalettes");
      return;
    }

    console.log("🎨 Fetching palettes with token:", token);

    setLoading(true);
    setError(null);

    try {
      const data = await getUserPalettes(token);

      console.log("✅ Palettes response:", data);

      // backend should return an array; if not, fallback to []
      setPalettes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("❌ Failed to fetch palettes:", err);
      setError(err.message || "Failed to load palettes");
    } finally {
      setLoading(false);
    }
  };

  // === Format backend palette for frontend ===
  const convertPaletteFormat = (backendPalette) => {
    return [
      backendPalette.color1,
      backendPalette.color2,
      backendPalette.color3,
      backendPalette.color4,
      backendPalette.color5,
    ].filter(Boolean); // drop null/undefined
  };

  // === Create palette from text ===
  const createFromDescription = async (description) => {
    if (!token) throw new Error("Authentication required");

    try {
      const savedPalette = await createPaletteFromDescription(description, token);
      setPalettes((prev) => [savedPalette, ...prev]);
      return convertPaletteFormat(savedPalette);
    } catch (err) {
      setError(err.message || "Failed to create palette");
      throw err;
    }
  };

  // === Create palette from image ===
  const createFromImage = async (imageFile, description = "") => {
    if (!token) throw new Error("Authentication required");

    try {
      const savedPalette = await createPaletteFromImage(imageFile, description, token);
      setPalettes((prev) => [savedPalette, ...prev]);
      return convertPaletteFormat(savedPalette);
    } catch (err) {
      setError(err.message || "Failed to create palette");
      throw err;
    }
  };

  // === Only load palettes when token changes (after login) ===
  useEffect(() => {
    if (token) {
      fetchPalettes();
    } else {
      setPalettes([]); // clear on logout
    }
  }, [token]);

  return {
    palettes,
    loading,
    error,
    createFromDescription,
    createFromImage,
    convertPaletteFormat,
    refetch: fetchPalettes,
  };
};
