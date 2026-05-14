import type { IAppOption } from '../app';
import type { Task, TaskCreate, TaskUpdate, TaskFilters } from './types';

function getApiBase(): string {
  const app = getApp<IAppOption>();
  return app.globalData.apiBase;
}

function buildQuery(params: Record<string, string | undefined>): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      parts.push(`${key}=${encodeURIComponent(value)}`);
    }
  }
  return parts.length ? `?${parts.join('&')}` : '';
}

function request<T>(options: {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  data?: unknown;
}): Promise<T> {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${getApiBase()}${options.url}`,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'Content-Type': 'application/json',
      },
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as T);
        } else {
          const detail = (res.data as Record<string, unknown>)?.detail;
          reject(new Error((detail as string) || `请求失败 (${res.statusCode})`));
        }
      },
      fail(err) {
        reject(new Error(err.errMsg || '网络请求失败'));
      },
    });
  });
}

export const taskApi = {
  getAll(filters: TaskFilters): Promise<Task[]> {
    const params: Record<string, string | undefined> = {
      priority: filters.priority,
      status: filters.status,
      sort_by: filters.sort_by,
      order: filters.order,
    };
    return request<Task[]>({ url: `/tasks${buildQuery(params)}` });
  },

  create(data: TaskCreate): Promise<Task> {
    return request<Task>({ url: '/tasks', method: 'POST', data });
  },

  update(id: number, data: TaskUpdate): Promise<Task> {
    return request<Task>({ url: `/tasks/${id}`, method: 'PUT', data });
  },

  remove(id: number): Promise<void> {
    return request<void>({ url: `/tasks/${id}`, method: 'DELETE' });
  },

  toggle(id: number): Promise<Task> {
    return request<Task>({ url: `/tasks/${id}/toggle`, method: 'PATCH' });
  },
};
