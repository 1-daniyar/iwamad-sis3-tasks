import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import { initialTasks, type Task } from '../data/tasks';

type TasksValue = {
  tasks: Task[];
  addTask: (title: string, notes: string) => void;
  deleteTask: (id: number) => void;
};

const TasksContext = createContext<TasksValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  // Ids only grow, so a deleted task's id is never given to another task.
  const nextId = useRef<number>(Math.max(0, ...initialTasks.map((task) => task.id)) + 1);

  function addTask(title: string, notes: string) {
    const task: Task = { id: nextId.current, title, notes };
    nextId.current += 1;
    setTasks((current) => [task, ...current]);
  }

  function deleteTask(id: number) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksValue {
  const value = useContext(TasksContext);
  if (!value) {
    throw new Error('useTasks must be used inside TasksProvider');
  }
  return value;
}
