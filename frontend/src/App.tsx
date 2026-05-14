import { useTasks } from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import SortControls from "./components/SortControls";
import "./App.css";

export default function App() {
  const {
    tasks,
    loading,
    error,
    filters,
    updateFilters,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  } = useTasks();

  if (loading && tasks.length === 0) {
    return <div className="app"><h1>加载中...</h1></div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>待办事项</h1>
      </header>
      <main className="app-main">
        {error && <div className="error-banner">{error}</div>}
        <TaskForm onAdd={addTask} />
        <div className="controls-row">
          <FilterBar filters={filters} onFilterChange={updateFilters} />
          <SortControls
            sortBy={filters.sort_by}
            order={filters.order}
            onSortChange={(sort_by, order) => updateFilters({ sort_by, order })}
          />
        </div>
        <TaskList
          tasks={tasks}
          loading={loading}
          onUpdate={updateTask}
          onDelete={deleteTask}
          onToggle={toggleTask}
        />
      </main>
    </div>
  );
}
