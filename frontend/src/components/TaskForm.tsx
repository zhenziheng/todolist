import { useState } from "react";
import type { TaskCreate, Priority } from "../types/task";

interface Props {
  onAdd: (data: TaskCreate) => Promise<void>;
}

const emptyForm: TaskCreate = {
  title: "",
  description: "",
  priority: "medium",
  due_date: null,
};

export default function TaskForm({ onAdd }: Props) {
  const [form, setForm] = useState<TaskCreate>({ ...emptyForm });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    // Convert empty date string to null
    const data: TaskCreate = {
      ...form,
      due_date: form.due_date || null,
    };
    await onAdd(data);
    setForm({ ...emptyForm });
    setSubmitting(false);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          className="form-input title-input"
          placeholder="需要做什么？"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <select
          className="form-select"
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}
        >
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
        <input
          type="date"
          className="form-input date-input"
          value={form.due_date ?? ""}
          onChange={(e) => setForm({ ...form, due_date: e.target.value || null })}
        />
        <button type="submit" className="btn btn-primary" disabled={submitting || !form.title.trim()}>
          {submitting ? "添加中..." : "添加"}
        </button>
      </div>
      <div className="form-row">
        <input
          type="text"
          className="form-input desc-input"
          placeholder="描述（可选）"
          value={form.description ?? ""}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>
    </form>
  );
}
