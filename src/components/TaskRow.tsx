import { Pressable, StyleSheet, Text } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeIn, SlideOutLeft } from 'react-native-reanimated';
import type { Task } from '../data/tasks';
import { colors } from '../theme';

type Props = {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
};

export default function TaskRow({ task, onPress, onDelete }: Props) {
  return (
    <Animated.View
      entering={FadeIn.duration(400)}
      exiting={SlideOutLeft.duration(300)}
      style={styles.row}
    >
      <Swipeable
        friction={2}
        rightThreshold={40}
        overshootRight={false}
        renderRightActions={() => (
          <Pressable
            accessibilityRole="button"
            onPress={onDelete}
            style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
          >
            <Text style={styles.actionText}>Delete</Text>
          </Pressable>
        )}
      >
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
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { marginBottom: 10 },
  card: {
    minHeight: 64,
    justifyContent: 'center',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  cardPressed: { backgroundColor: colors.pressed, borderColor: colors.primary },
  title: { fontSize: 18, fontWeight: '600', color: colors.text },
  notes: { marginTop: 2, fontSize: 14, color: colors.muted },
  action: {
    width: 88,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.danger,
  },
  actionPressed: { backgroundColor: colors.dangerPressed },
  actionText: { fontSize: 16, fontWeight: '600', color: colors.white },
});
