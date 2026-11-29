import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import Button from '../../src/components/Button';
import { useTasks } from '../../src/context/TasksContext';
import { colors } from '../../src/theme';

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask } = useTasks();
  const [deleted, setDeleted] = useState<boolean>(false);
  const task = tasks.find((item) => item.id === Number(id));

  function remove(taskId: number) {
    setDeleted(true);
    deleteTask(taskId);
    router.dismissTo('/');
  }

  // Blank while the screen closes, instead of flashing "not found".
  if (deleted) {
    return <View style={styles.screen} />;
  }

  if (!task) {
    return (
      <View style={styles.screen}>
        <Stack.Screen options={{ title: 'Task not found' }} />
        <View style={styles.content}>
          <Text style={styles.title}>Task not found</Text>
          <Text style={styles.notes}>There is no task with id {id}.</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: task.title }} />
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.notes}>{task.notes || 'No notes.'}</Text>
      <Button label="Delete task" variant="danger" onPress={() => remove(task.id)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  title: { marginBottom: 10, fontSize: 24, fontWeight: 'bold', color: colors.text },
  notes: { marginBottom: 24, fontSize: 16, color: colors.muted },
});
