import React, { useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
} from 'react-native';

import { getTasks, saveTasks } from '../storage/taskStorage';

export default function EditTaskScreen({ route, navigation }) {
  const task = route?.params?.task;

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>No task selected</Text>
      </View>
    );
  }

  const [title, setTitle] = useState(task.title);
  const [moduleName, setModuleName] = useState(task.module);
  const [dueDate, setDueDate] = useState(task.dueDate);
  const [priority, setPriority] = useState(task.priority);
  const [notes, setNotes] = useState(task.notes || '');
  const [error, setError] = useState('');

  const updateTask = async () => {
    if (!title.trim() || !moduleName.trim() || !dueDate.trim()) {
      setError('Title, module and due date are required.');
      return;
    }

    const tasks = await getTasks();

    const updatedTasks = tasks.map((item) =>
      item.id === task.id
        ? {
            ...item,
            title: title.trim(),
            module: moduleName.trim(),
            dueDate: dueDate.trim(),
            priority,
            notes: notes.trim(),
          }
        : item
    );

    await saveTasks(updatedTasks);

    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard' }],
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Edit Task</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Text style={styles.label}>Task Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Module</Text>
      <TextInput style={styles.input} value={moduleName} onChangeText={setModuleName} />

      <Text style={styles.label}>Due Date</Text>
      <TextInput style={styles.input} value={dueDate} onChangeText={setDueDate} />

      <Text style={styles.label}>Priority</Text>
      <View style={styles.priorityRow}>
        {['High', 'Medium', 'Low'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.priorityBtn,
              priority === item && styles.selectedPriority,
            ]}
            onPress={() => setPriority(item)}
          >
            <Text
              style={[
                styles.priorityText,
                priority === item && styles.selectedPriorityText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={[styles.input, styles.notes]}
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={updateTask}>
        <Text style={styles.buttonText}>Update Task</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F4FBF7' },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F5132',
    marginBottom: 20,
  },
  error: {
    backgroundColor: '#FEE2E2',
    color: '#991B1B',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontWeight: '600',
  },
  label: { color: '#254D38', fontWeight: '600', marginBottom: 6 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CFE8D8',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  notes: { minHeight: 100, textAlignVertical: 'top' },
  priorityRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  priorityBtn: {
    width: '31%',
    padding: 13,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CFE8D8',
  },
  selectedPriority: { backgroundColor: '#0F5132' },
  priorityText: { textAlign: 'center', color: '#0F5132', fontWeight: 'bold' },
  selectedPriorityText: { color: '#FFFFFF' },
  button: {
    backgroundColor: '#0F5132',
    padding: 16,
    borderRadius: 15,
    marginBottom: 40,
  },
  buttonText: { color: '#FFFFFF', textAlign: 'center', fontWeight: 'bold' },
});