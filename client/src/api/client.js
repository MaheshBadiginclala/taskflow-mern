const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      payload.message || `Request failed with status ${response.status}`
    );
    error.status = response.status;
    error.details = payload.errors || [];
    throw error;
  }

  return payload;
}

function buildQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "" && value !== "all") {
      search.set(key, value);
    }
  });
  const str = search.toString();
  return str ? `?${str}` : "";
}

export const api = {
  getHealth: () => request("/api/health"),
  getTasks: (filters) => request(`/api/tasks${buildQuery(filters)}`),
  createTask: (data) =>
    request("/api/tasks", { method: "POST", body: JSON.stringify(data) }),
  updateTask: (id, data) =>
    request(`/api/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  deleteTask: (id) =>
    request(`/api/tasks/${id}`, { method: "DELETE" }),
};
