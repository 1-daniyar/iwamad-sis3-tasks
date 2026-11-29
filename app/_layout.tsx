import { Stack } from 'expo-router';
import { TasksProvider } from '../src/context/TasksContext';

// Keeps the list under a screen opened by a deep link, so Back returns to it.
export const unstable_settings = { anchor: 'index' };

export default function RootLayout() {
  return (
    <TasksProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'My tasks' }} />
        <Stack.Screen name="tasks/new" options={{ title: 'New task' }} />
        <Stack.Screen name="tasks/[id]" options={{ title: 'Task' }} />
      </Stack>
    </TasksProvider>
  );
}
