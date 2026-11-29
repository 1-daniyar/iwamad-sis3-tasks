export type Task = {
  id: number;
  title: string;
  notes: string;
};

export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Submit IWaMAD SIS 3',
    notes: 'Paste the repository URL into Teams before the deadline.',
  },
  {
    id: 2,
    title: 'Review lecture notes',
    notes: 'Navigation, gestures and animations.',
  },
  {
    id: 3,
    title: 'Buy groceries',
    notes: 'Bread, milk and fruit.',
  },
];
