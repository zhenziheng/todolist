import { useState } from "react";
import type { Task, TaskUpdate, Priority } from "../types/task";

interface Props {
  task: Task;
  onUpdate: (id: number, data: TaskUpdate) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onToggle: (id: number) => Promise<void>;
}

const priorityLabels: Record<string, string> = {
  high: "高",
  medium: "中",
  low: "低",
};

export default function TaskItem({ task, onUpdate, onDelete, onToggle }: Props) {
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState<TaskUpdate>({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  const startEdit = () => {
    setEditForm({
      title: task.title,
      description: task.description,
      priority: task.priority as Priority,
      due_date: task.due_date,
    });
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setEditForm({});
  };

  const saveEdit = async () => {
    await onUpdate(task.id, editForm);
    setEditing(false);
    setEditForm({});
  };

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(task.id);
      setConfirmDelete(false);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString();
  };

  const isOverdue =
    task.due_date && !task.completed && new Date(task.due_date) < new Date(new Date().toDateString());

  if (editing) {
    return (
      <div className={`task-item priority-${task.priority} editing`}>
        <div className="task-edit-form">
          <input
            type="text"
            className="form-input"
            value={editForm.title ?? ""}
            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
          />
          <select
            className="form-select"
            value={editForm.priority ?? task.priority}
            onChange={(e) => setEditForm({ ...editForm, priority: e.target.value as Priority })}
          >
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
          <input
            type="date"
            className="form-input"
            value={editForm.due_date ?? ""}
            onChange={(e) => setEditForm({ ...editForm, due_date: e.target.value || null })}
          />
          <input
            type="text"
            className="form-input"
            placeholder="描述"
            value={editForm.description ?? ""}
            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
          />
          <div className="edit-actions">
            <button className="btn btn-sm btn-primary" onClick={saveEdit}>保存</button>
            <button className="btn btn-sm" onClick={cancelEdit}>取消</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`task-item priority-${task.priority} ${task.completed ? "completed" : ""}`}>
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        <div className="task-content">
          <span className="task-title">{task.title}</span>
          {task.description && <span className="task-desc">{task.description}</span>}
          <div className="task-meta">
            <span className={`priority-badge ${task.priority}`}>{priorityLabels[task.priority]}</span>
            {task.due_date && (
              <span className={`due-date ${isOverdue ? "overdue" : ""}`}>
                截止：{formatDate(task.due_date)}
              </span>
            )}
          </div>
        </div>
        <div className="task-actions">
          <button className="btn btn-sm" onClick={onToggle.bind(null, task.id)}>
            {task.completed ? "撤销" : "完成"}
          </button>
          <button className="btn btn-sm" onClick={startEdit}>编辑</button>
          <button className={`btn btn-sm ${confirmDelete ? "btn-danger" : ""}`} onClick={handleDelete}>
            {confirmDelete ? "确认删除？" : "删除"}
          </button>
        </div>
      </div>
    </div>
  );
}
