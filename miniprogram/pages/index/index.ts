import type { Task, TaskCreate, TaskUpdate, TaskFilters } from '../../utils/types';
import { taskApi } from '../../utils/api';

const DEFAULT_FILTERS: TaskFilters = {
  sort_by: 'created_at',
  order: 'desc',
};

// Prevent race conditions from rapid clicks
let fetchId = 0;
let errorTimer: ReturnType<typeof setTimeout> | null = null;

Page({
  data: {
    tasks: [] as Task[],
    loading: false,
    error: '',
    filters: { ...DEFAULT_FILTERS } as TaskFilters,
  },

  onLoad() {
    this.fetchTasks();
  },

  async fetchTasks() {
    const id = ++fetchId;
    this.setData({ loading: true, error: '' });
    try {
      const tasks = await taskApi.getAll(this.data.filters);
      if (id === fetchId) this.setData({ tasks });
    } catch (e) {
      if (id !== fetchId) return;
      const msg = e instanceof Error ? e.message : '获取任务失败';
      this.showError(msg);
    } finally {
      if (id === fetchId) this.setData({ loading: false });
    }
  },

  showError(msg: string) {
    this.setData({ error: msg });
    if (errorTimer) clearTimeout(errorTimer);
    errorTimer = setTimeout(() => {
      this.setData({ error: '' });
    }, 4000);
  },

  onFilterChange(e: WechatMiniprogram.CustomEvent<Partial<TaskFilters>>) {
    const filters = { ...this.data.filters, ...e.detail };
    this.setData({ filters }, () => this.fetchTasks());
  },

  async onAdd(e: WechatMiniprogram.CustomEvent<TaskCreate>) {
    try {
      await taskApi.create(e.detail);
      (this.selectComponent('#taskForm') as WechatMiniprogram.Component).reset();
      await this.fetchTasks();
    } catch (err) {
      (this.selectComponent('#taskForm') as WechatMiniprogram.Component).onAddError();
      const msg = err instanceof Error ? err.message : '添加失败';
      this.showError(msg);
    }
  },

  async onToggle(e: WechatMiniprogram.CustomEvent<{ id: number }>) {
    try {
      await taskApi.toggle(e.detail.id);
      await this.fetchTasks();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '操作失败';
      this.showError(msg);
    }
  },

  async onUpdate(e: WechatMiniprogram.CustomEvent<{ id: number; data: TaskUpdate }>) {
    try {
      await taskApi.update(e.detail.id, e.detail.data);
      await this.fetchTasks();
      // fetchTasks triggers observer which resets editing/saving automatically
    } catch (err) {
      // Notify the specific task-item to stop saving
      // The error originated from the item with e.detail.id
      const items = this.selectAllComponents('task-item');
      for (const item of items) {
        if ((item as WechatMiniprogram.Component & { properties: { task: Task } }).properties.task.id === e.detail.id) {
          (item as WechatMiniprogram.Component).onUpdateError();
          break;
        }
      }
      const msg = err instanceof Error ? err.message : '更新失败';
      this.showError(msg);
    }
  },

  async onDelete(e: WechatMiniprogram.CustomEvent<{ id: number }>) {
    try {
      await taskApi.remove(e.detail.id);
      await this.fetchTasks();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '删除失败';
      this.showError(msg);
    }
  },
});
