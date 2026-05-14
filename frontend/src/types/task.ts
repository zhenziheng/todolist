export type Priority = "high" | "medium" | "low";

export interface Task {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  priority: Priority;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface TaskCreate {
  title: string;
  description?: string;
  priority?: Priority;
  due_date?: string | null;
}

export interface TaskUpdate {
  title?: string;
  description?: string;
  priority?: Priority;
  due_date?: string | null;
  completed?: boolean;
}

export type SortField = "priority" | "due_date" | "created_at";
export type SortOrder = "asc" | "desc";

export interface TaskFilters {
  priority?: Priority;
  status?: "active" | "completed";
  sort_by: SortField;
  order: SortOrder;
}
