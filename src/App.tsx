import FilterControls from './components/FilterControls';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import { useState } from 'react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

const App = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Học Redux Toolkit', completed: false, priority: 'high' },
    { id: '2', title: 'Làm bài tập TS', completed: true, priority: 'medium' },
  ]);

  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    search: '',
  });

  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleAddOrUpdate = (title: string, priority: 'low' | 'medium' | 'high') => {
    if (editingTask) {
      // Cập nhật task
      setTasks(tasks.map((t) =>
        t.id === editingTask.id ? { ...t, title, priority } : t
      ));
      setEditingTask(null);
    } else {
      // Thêm mới
      setTasks([
        ...tasks,
        { id: Date.now().toString(), title, completed: false, priority },
      ]);
    }
  };

  const handleToggle = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const handleDelete = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  };

  const filteredTasks = tasks.filter((t) => {
    const matchStatus =
      filters.status === 'all' ||
      (filters.status === 'completed' && t.completed) ||
      (filters.status === 'active' && !t.completed);

    const matchPriority = filters.priority === 'all' || t.priority === filters.priority;
    const matchSearch = t.title.toLowerCase().includes(filters.search.toLowerCase());

    return matchStatus && matchPriority && matchSearch;
  });

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">📝 Task Manager</h1>
      <TaskForm
        onAddOrUpdate={handleAddOrUpdate}
        editingTask={editingTask}
        onCancelEdit={() => setEditingTask(null)}
      />
      <FilterControls
        status={filters.status}
        priority={filters.priority}
        search={filters.search}
        onStatusChange={(status) => setFilters({ ...filters, status })}
        onPriorityChange={(priority) => setFilters({ ...filters, priority })}
        onSearchChange={(search) => setFilters({ ...filters, search })}
      />
      <div>
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            {...task}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEditClick={() => setEditingTask(task)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
