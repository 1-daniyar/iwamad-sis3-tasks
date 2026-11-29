import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { LinearTransition } from 'react-native-reanimated';
import Button from '../src/components/Button';
import TaskRow from '../src/components/TaskRow';
import { useTasks } from '../src/context/TasksContext';
import { colors } from '../src/theme';

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Button label="+ New task" onPress={() => router.push('/tasks/new')} />
      </View>
      <Text style={styles.hint}>Swipe a task to the left to delete it.</Text>
      <Animated.FlatList
        // The other rows move smoothly when a task is added or deleted.
        itemLayoutAnimation={LinearTransition}
        data={tasks}
        keyExtractor={(task) => String(task.id)}
        renderItem={({ item }) => (
          <TaskRow
            task={item}
            onPress={() => router.push(`/tasks/${item.id}`)}
            onDelete={() => deleteTask(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  top: { marginBottom: 12 },
  hint: { marginBottom: 10, fontSize: 14, color: colors.muted },
  empty: { marginTop: 32, textAlign: 'center', fontSize: 16, color: colors.muted },
});
