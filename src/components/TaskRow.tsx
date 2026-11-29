import { Pressable, StyleSheet, Text } from 'react-native';
import type { Task } from '../data/tasks';
import { colors } from '../theme';

type Props = {
  task: Task;
  onPress: () => void;
};

export default function TaskRow({ task, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Text style={styles.title}>{task.title}</Text>
      {task.notes !== '' && (
        <Text style={styles.notes} numberOfLines={1}>
          {task.notes}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 64,
    justifyContent: 'center',
    padding: 14,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  cardPressed: { backgroundColor: colors.pressed, borderColor: colors.primary },
  title: { fontSize: 18, fontWeight: '600', color: colors.text },
  notes: { marginTop: 2, fontSize: 14, color: colors.muted },
});
