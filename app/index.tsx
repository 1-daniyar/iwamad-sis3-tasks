import { FlatList, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Button from '../src/components/Button';
import TaskRow from '../src/components/TaskRow';
import { useTasks } from '../src/context/TasksContext';
import { colors } from '../src/theme';

export default function TaskListScreen() {
  const { tasks } = useTasks();

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Button label="+ New task" onPress={() => router.push('/tasks/new')} />
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(task) => String(task.id)}
        renderItem={({ item }) => (
          <TaskRow task={item} onPress={() => router.push(`/tasks/${item.id}`)} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  top: { marginBottom: 12 },
  empty: { marginTop: 32, textAlign: 'center', fontSize: 16, color: colors.muted },
});
