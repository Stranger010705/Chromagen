// utils/api.js
const BASE_URL = "/api";

// Helper to check response
async function checkResponse(res) {
  const text = await res.text(); // always read as text
  let data;

  try {
    data = JSON.parse(text); // parse JSON
  } catch (err) {
    console.error("❌ Non-JSON response:", text.substring(0, 200));
    throw new Error(`Invalid response format (status ${res.status})`);
  }

  if (!res.ok) {
    const error = data.error || data.message || res.statusText;
    throw new Error(error);
  }
  return data;
}

// === AUTH FUNCTIONS ===
export async function registerUser(userData) {
  const res = await fetch(`${BASE_URL}/users/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return checkResponse(res);
}

export async function loginUser(credentials) {
  const res = await fetch(`${BASE_URL}/users/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  return checkResponse(res);
}

export async function getProfile(accessToken) {
  const res = await fetch(`${BASE_URL}/users/profile/`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  return checkResponse(res);
}

// === PALETTE FUNCTIONS ===
export async function createPaletteFromDescription(description, accessToken) {
  const formData = new FormData();
  formData.append("description", description);

  const res = await fetch(`${BASE_URL}/palettes/create/`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${accessToken}` },
    body: formData,
  });
  return checkResponse(res);
}

export async function createPaletteFromImage(imageFile, description = "", accessToken) {
  const formData = new FormData();
  formData.append("image", imageFile);
  if (description) formData.append("description", description);

  const res = await fetch(`${BASE_URL}/palettes/create/`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${accessToken}` },
    body: formData,
  });
  return checkResponse(res);
}

export async function getUserPalettes(accessToken) {
  const res = await fetch(`${BASE_URL}/palettes/`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  return checkResponse(res);
}

// === JWT refresh ===
export async function refreshToken(refreshToken) {
  const res = await fetch(`${BASE_URL}/users/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: refreshToken }),
  });
  return checkResponse(res);
}
