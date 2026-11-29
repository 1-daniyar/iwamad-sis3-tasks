import { useRef, useState, type ComponentRef } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import Button from '../../src/components/Button';
import { useTasks } from '../../src/context/TasksContext';
import { colors } from '../../src/theme';

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');
  const notesInput = useRef<ComponentRef<typeof TextInput>>(null);

  function changeTitle(text: string) {
    setTitle(text);
    setError('');
  }

  function save() {
    const trimmed = title.trim();
    if (trimmed === '') {
      setError('Please enter a title.');
      return;
    }
    addTask(trimmed, notes.trim());
    // Also works when this screen was opened directly by its URL.
    router.dismissTo('/');
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Title</Text>
        <TextInput
          value={title}
          onChangeText={changeTitle}
          placeholder="What needs to be done?"
          placeholderTextColor={colors.muted}
          style={[styles.input, error !== '' && styles.inputError]}
          autoFocus
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => notesInput.current?.focus()}
        />
        {error !== '' && (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {error}
          </Text>
        )}

        <Text style={styles.label}>Notes (optional)</Text>
        <TextInput
          ref={notesInput}
          value={notes}
          onChangeText={setNotes}
          placeholder="Details"
          placeholderTextColor={colors.muted}
          style={styles.input}
          returnKeyType="done"
          onSubmitEditing={save}
        />

        <Button label="Save task" onPress={save} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  label: { marginBottom: 6, fontSize: 14, fontWeight: '600', color: colors.text },
  input: {
    minHeight: 48,
    marginBottom: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.card,
    fontSize: 16,
    color: colors.text,
  },
  inputError: { borderColor: colors.danger, marginBottom: 6 },
  error: { marginBottom: 16, fontSize: 14, color: colors.danger },
});
