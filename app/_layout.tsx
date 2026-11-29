import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TasksProvider } from '../src/context/TasksContext';
import { colors } from '../src/theme';

// Keeps the list under a screen opened by a deep link, so Back returns to it.
export const unstable_settings = { anchor: 'index' };

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TasksProvider>
        <Stack
          screenOptions={{
            // An opaque header: on iPhone the content then starts below it.
            headerTransparent: false,
            headerStyle: { backgroundColor: colors.card },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'My tasks' }} />
          <Stack.Screen
            name="tasks/new"
            options={{
              title: 'New task',
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen name="tasks/[id]" options={{ title: 'Task' }} />
        </Stack>
      </TasksProvider>
    </GestureHandlerRootView>
  );
}
