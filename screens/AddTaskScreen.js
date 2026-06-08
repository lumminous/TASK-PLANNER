import React, { useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  View,
} from 'react-native';

import { getTasks, saveTasks } from '../storage/taskStorage';

export default function AddTaskScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [moduleName, setModuleName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [notes, setNotes] = useState('');

  const addTask = async () => {
    if (!title.trim() || !moduleName.trim() || !dueDate.trim()) {
      Alert.alert('Validation Error', 'Please fill title, module and due date.');
      return;
    }

    const currentTasks = await getTasks();

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      module: moduleName.trim(),
      dueDate: dueDate.trim(),
      priority,
      notes: notes.trim(),
      completed: false,
    };

    const updatedTasks = [...currentTasks, newTask];

    await saveTasks(updatedTasks);

    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard' }],
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Add New Task</Text>

      <Text style={styles.label}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Mobile App Assignment"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Module</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Mobile Development"
        value={moduleName}
        onChangeText={setModuleName}
      />

      <Text style={styles.label}>Due Date</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 2026-06-20"
        value={dueDate}
        onChangeText={setDueDate}
      />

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
        placeholder="Add extra details..."
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Save Task</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4FBF7',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F5132',
    marginBottom: 20,
  },
  label: {
    color: '#254D38',
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CFE8D8',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  notes: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  priorityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  priorityBtn: {
    width: '31%',
    padding: 13,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CFE8D8',
  },
  selectedPriority: {
    backgroundColor: '#0F5132',
  },
  priorityText: {
    textAlign: 'center',
    color: '#0F5132',
    fontWeight: 'bold',
  },
  selectedPriorityText: {
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#0F5132',
    padding: 16,
    borderRadius: 15,
    marginBottom: 40,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});