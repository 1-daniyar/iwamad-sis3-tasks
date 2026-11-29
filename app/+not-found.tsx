import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, Stack } from 'expo-router';
import { colors } from '../src/theme';

export default function NotFoundScreen() {
  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={styles.title}>404: Page not found</Text>
      <Pressable
        accessibilityRole="link"
        onPress={() => router.replace('/')}
        style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}
      >
        <Text style={styles.linkText}>Back to my tasks</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: colors.background,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.text },
  link: {
    minHeight: 44,
    justifyContent: 'center',
    marginTop: 16,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  linkPressed: { backgroundColor: colors.pressed },
  linkText: { fontSize: 18, color: colors.primary },
});
