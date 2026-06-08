import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, task.completed && styles.completedText]}>
          {task.title}
        </Text>

        <Text style={styles.module}>{task.module}</Text>
        <Text style={styles.date}>Due: {task.dueDate}</Text>

        <Text style={[
          styles.priority,
          task.priority === 'High' ? styles.high :
          task.priority === 'Medium' ? styles.medium :
          styles.low
        ]}>
          {task.priority} Priority
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={onToggle} style={styles.smallBtn}>
          <Text style={styles.smallText}>{task.completed ? 'Undo' : 'Done'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onEdit} style={styles.editBtn}>
          <Text style={styles.smallText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
          <Text style={styles.smallText}>Del</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#163B29',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#7A8F83',
  },
  module: {
    color: '#5F7569',
    marginTop: 4,
  },
  date: {
    color: '#6B7280',
    marginTop: 4,
    fontSize: 12,
  },
  priority: {
    marginTop: 6,
    fontWeight: 'bold',
    fontSize: 12,
  },
  high: { color: '#DC2626' },
  medium: { color: '#D97706' },
  low: { color: '#16A34A' },
  actions: {
    justifyContent: 'space-between',
    marginLeft: 10,
  },
  smallBtn: {
    backgroundColor: '#0F5132',
    padding: 8,
    borderRadius: 8,
    marginBottom: 5,
  },
  editBtn: {
    backgroundColor: '#2563EB',
    padding: 8,
    borderRadius: 8,
    marginBottom: 5,
  },
  deleteBtn: {
    backgroundColor: '#DC2626',
    padding: 8,
    borderRadius: 8,
  },
  smallText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});