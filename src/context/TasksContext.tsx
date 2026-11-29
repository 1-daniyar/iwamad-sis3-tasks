import { createContext, useContext, useState, type ReactNode } from 'react';
import { initialTasks, type Task } from '../data/tasks';

type TasksValue = {
  tasks: Task[];
};

const TasksContext = createContext<TasksValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks] = useState<Task[]>(initialTasks);

  return <TasksContext.Provider value={{ tasks }}>{children}</TasksContext.Provider>;
}

export function useTasks(): TasksValue {
  const value = useContext(TasksContext);
  if (!value) {
    throw new Error('useTasks must be used inside TasksProvider');
  }
  return value;
}
