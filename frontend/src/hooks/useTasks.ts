import { useState, useEffect, useCallback } from "react";
import type { Task, TaskCreate, TaskUpdate, TaskFilters, SortField, SortOrder } from "../types/task";
import { taskApi } from "../api/tasks";

const DEFAULT_FILTERS: TaskFilters = {
  sort_by: "created_at",
  order: "desc",
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);

  const refreshTasks = useCallback(async (currentFilters: TaskFilters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.getAll(currentFilters);
      setTasks(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "获取任务失败");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshTasks(filters);
  }, [filters, refreshTasks]);

  const updateFilters = (partial: Partial<TaskFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const addTask = async (data: TaskCreate) => {
    setError(null);
    try {
      await taskApi.create(data);
      await refreshTasks(filters);
    } catch (e) {
      setError(e instanceof Error ? e.message : "添加任务失败");
    }
  };

  const updateTask = async (id: number, data: TaskUpdate) => {
    setError(null);
    try {
      await taskApi.update(id, data);
      await refreshTasks(filters);
    } catch (e) {
      setError(e instanceof Error ? e.message : "更新任务失败");
    }
  };

  const deleteTask = async (id: number) => {
    setError(null);
    try {
      await taskApi.remove(id);
      await refreshTasks(filters);
    } catch (e) {
      setError(e instanceof Error ? e.message : "删除任务失败");
    }
  };

  const toggleTask = async (id: number) => {
    setError(null);
    try {
      await taskApi.toggle(id);
      await refreshTasks(filters);
    } catch (e) {
      setError(e instanceof Error ? e.message : "切换状态失败");
    }
  };

  return {
    tasks,
    loading,
    error,
    filters,
    updateFilters,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  } as const;
}
