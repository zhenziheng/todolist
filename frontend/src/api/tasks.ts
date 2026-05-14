import type { Task, TaskCreate, TaskUpdate, TaskFilters } from "../types/task";

const API_BASE = "/api";

function buildQuery(params: Record<string, string | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      search.set(key, value);
    }
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || `Request failed: ${res.status}`);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return res.json();
}

export const taskApi = {
  getAll(filters: TaskFilters): Promise<Task[]> {
    const params: Record<string, string | undefined> = {
      priority: filters.priority,
      status: filters.status,
      sort_by: filters.sort_by,
      order: filters.order,
    };
    return fetch(`${API_BASE}/tasks${buildQuery(params)}`).then(handleResponse);
  },

  getById(id: number): Promise<Task> {
    return fetch(`${API_BASE}/tasks/${id}`).then(handleResponse);
  },

  create(data: TaskCreate): Promise<Task> {
    return fetch(`${API_BASE}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(handleResponse);
  },

  update(id: number, data: TaskUpdate): Promise<Task> {
    return fetch(`${API_BASE}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(handleResponse);
  },

  remove(id: number): Promise<void> {
    return fetch(`${API_BASE}/tasks/${id}`, {
      method: "DELETE",
    }).then(handleResponse);
  },

  toggle(id: number): Promise<Task> {
    return fetch(`${API_BASE}/tasks/${id}/toggle`, {
      method: "PATCH",
    }).then(handleResponse);
  },
};
