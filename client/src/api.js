// Base address of the backend
const API_BASE = "http://localhost:5000/api";

// Reusable function for all API calls
async function apiClient(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;

  // Spread options first, then set headers last so custom headers are merged
  const config = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  // Add the auth token if the user has one
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Turn an object body into JSON text
  if (config.body && typeof config.body === "object") {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);

    // fetch does not throw on 404 or 500, so we check response.ok
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `API Error: ${response.status}`);
    }

    // 204 means success with no content
    if (response.status === 204) {
      return null;
    }

    // Read the JSON body
    return await response.json();
  } catch (error) {
    console.error("API request failed:", error.message);
    throw error;
  }
}

// Task API functions
export const getTasks = () => apiClient("/tasks");

export const createTask = (data) => apiClient("/tasks", { method: "POST", body: data });

export const updateTask = (id, data) => apiClient(`/tasks/${id}`, { method: "PATCH", body: data });

export const deleteTask = (id) => apiClient(`/tasks/${id}`, { method: "DELETE" });

export default apiClient;
