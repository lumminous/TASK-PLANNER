import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import TaskItem from '../components/TaskItem';
import { getTasks, saveTasks } from '../storage/taskStorage';

export default function DashboardScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [studentName, setStudentName] = useState('Student');
  const [menuVisible, setMenuVisible] = useState(false);

  const loadData = async () => {
    const savedTasks = await getTasks();
    const userData = await AsyncStorage.getItem('loggedInUser');

    if (userData) {
      const user = JSON.parse(userData);
      setStudentName(user.name || 'Student');
    }

    setTasks(savedTasks);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const toggleTask = async (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );

    setTasks(updatedTasks);
    await saveTasks(updatedTasks);
  };

  const deleteTask = async (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    await saveTasks(updatedTasks);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('loggedInUser');
    setMenuVisible(false);
    navigation.replace('Login');
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()) ||
    task.module.toLowerCase().includes(search.toLowerCase())
  );

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  return (
    <View style={styles.mainWrapper}>
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.drawer}>
            <Text style={styles.drawerTitle}>Smart Planner</Text>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => setMenuVisible(false)}
            >
              <Text style={styles.drawerText}>Dashboard</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('AddTask');
              }}
            >
              <Text style={styles.drawerText}>Add Task</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('Settings');
              }}
            >
              <Text style={styles.drawerText}>Settings</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.drawerLogout} onPress={logout}>
              <Text style={styles.drawerLogoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <ScrollView style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.hamburger}
            onPress={() => setMenuVisible(true)}
          >
            <Text style={styles.hamburgerText}>☰</Text>
          </TouchableOpacity>

          <View>
            <Text style={styles.welcome}>Welcome, {studentName}</Text>
            <Text style={styles.subtitle}>Manage your academic tasks.</Text>
          </View>
        </View>

        <View style={styles.cardContainer}>
          <View style={styles.card}>
            <Text style={styles.cardNumber}>{tasks.length}</Text>
            <Text style={styles.cardText}>Total</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardNumber}>{completed}</Text>
            <Text style={styles.cardText}>Completed</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardNumber}>{pending}</Text>
            <Text style={styles.cardText}>Pending</Text>
          </View>
        </View>

        <TextInput
          placeholder="Search tasks by title or module..."
          placeholderTextColor="#8FA99B"
          value={search}
          onChangeText={setSearch}
          style={styles.search}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddTask')}
        >
          <Text style={styles.buttonText}>+ Add New Task</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>My Tasks</Text>

        {filteredTasks.length === 0 ? (
          <Text style={styles.emptyText}>No tasks found. Add your first task.</Text>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id)}
              onEdit={() => navigation.navigate('EditTask', { task })}
              onDelete={() => deleteTask(task.id)}
            />
          ))
        )}

        
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: '#F4FBF7' },
  container: { flex: 1, padding: 20, backgroundColor: '#F4FBF7' },
  topBar: { flexDirection: 'row', alignItems: 'center', marginTop: 10, marginBottom: 20 },
  hamburger: {
    width: 44,
    height: 44,
    backgroundColor: '#0F5132',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  hamburgerText: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  welcome: { fontSize: 22, fontWeight: 'bold', color: '#0F5132' },
  subtitle: { color: '#6B7280' },
  cardContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  card: {
    backgroundColor: '#FFFFFF',
    width: '31%',
    padding: 15,
    borderRadius: 16,
    elevation: 3,
    alignItems: 'center',
  },
  cardNumber: { fontSize: 24, fontWeight: 'bold', color: '#0F5132' },
  cardText: { fontSize: 12, color: '#6B7280' },
  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#CFE8D8',
  },
  addButton: {
    backgroundColor: '#0F5132',
    padding: 16,
    borderRadius: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F5132',
    marginBottom: 10,
  },
  emptyText: { textAlign: 'center', color: '#6B7280', marginVertical: 30 },
  logoutButton: {
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 40,
  },
  buttonText: { color: '#FFFFFF', textAlign: 'center', fontWeight: 'bold' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  drawer: { width: 260, height: '100%', backgroundColor: '#FFFFFF', padding: 24 },
  drawerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F5132',
    marginBottom: 30,
  },
  drawerItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  drawerText: { fontSize: 16, color: '#163B29', fontWeight: '600' },
  drawerLogout: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 12,
    marginTop: 30,
  },
  drawerLogoutText: { color: '#FFFFFF', textAlign: 'center', fontWeight: 'bold' },
});