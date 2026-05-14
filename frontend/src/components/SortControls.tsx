import type { SortField, SortOrder } from "../types/task";

interface Props {
  sortBy: SortField;
  order: SortOrder;
  onSortChange: (field: SortField, order: SortOrder) => void;
}

export default function SortControls({ sortBy, order, onSortChange }: Props) {
  return (
    <div className="sort-controls">
      <label>排序：</label>
      <select
        className="form-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as SortField, order)}
      >
        <option value="created_at">创建时间</option>
        <option value="priority">优先级</option>
        <option value="due_date">截止日期</option>
      </select>
      <select
        className="form-select"
        value={order}
        onChange={(e) => onSortChange(sortBy, e.target.value as SortOrder)}
      >
        <option value="desc">降序</option>
        <option value="asc">升序</option>
      </select>
    </div>
  );
}
