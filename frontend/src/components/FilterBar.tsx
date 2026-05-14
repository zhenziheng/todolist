import type { TaskFilters, Priority } from "../types/task";

interface Props {
  filters: TaskFilters;
  onFilterChange: (f: Partial<TaskFilters>) => void;
}

export default function FilterBar({ filters, onFilterChange }: Props) {
  return (
    <div className="filter-bar">
      <select
        className="form-select"
        value={filters.status ?? ""}
        onChange={(e) =>
          onFilterChange({ status: (e.target.value || undefined) as "active" | "completed" | undefined })
        }
      >
        <option value="">全部任务</option>
        <option value="active">未完成</option>
        <option value="completed">已完成</option>
      </select>
      <select
        className="form-select"
        value={filters.priority ?? ""}
        onChange={(e) =>
          onFilterChange({ priority: (e.target.value || undefined) as Priority | undefined })
        }
      >
        <option value="">全部优先级</option>
        <option value="high">高</option>
        <option value="medium">中</option>
        <option value="low">低</option>
      </select>
    </div>
  );
}
