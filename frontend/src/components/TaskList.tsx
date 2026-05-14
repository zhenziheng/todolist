import type { Task, TaskUpdate } from "../types/task";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  loading: boolean;
  onUpdate: (id: number, data: TaskUpdate) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onToggle: (id: number) => Promise<void>;
}

export default function TaskList({ tasks, loading, onUpdate, onDelete, onToggle }: Props) {
  if (loading) {
    return <div className="task-list-loading">加载中...</div>;
  }

  if (tasks.length === 0) {
    return <div className="task-list-empty">暂无任务，在上方添加一个吧！</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
