import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen({ navigation }) {
  const [user, setUser] = useState(null);

  const loadUser = async () => {
    const data = await AsyncStorage.getItem('loggedInUser');
    if (data) {
      setUser(JSON.parse(data));
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadUser();
    }, [])
  );

  const logout = async () => {
    await AsyncStorage.removeItem('loggedInUser');
    navigation.replace('Login');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.hamburger}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.hamburgerText}>←</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Settings</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Student Profile</Text>

        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user?.name || 'Student'}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email || 'Not Available'}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>App Information</Text>

        <Text style={styles.label}>Application</Text>
        <Text style={styles.value}>Smart Student Planner</Text>

        <Text style={styles.label}>Version</Text>
        <Text style={styles.value}>1.0.0</Text>

        <Text style={styles.label}>Theme</Text>
        <Text style={styles.value}>Green Academic Theme</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>About</Text>

        <Text style={styles.aboutText}>
          Smart Student Planner helps students organise modules,
          assignments, priorities, deadlines and academic activities
          in one easy-to-use mobile application.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={logout}
      >
        <Text style={styles.buttonText}>Logout</Text>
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

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  hamburger: {
    width: 44,
    height: 44,
    backgroundColor: '#0F5132',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  hamburgerText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F5132',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#CFE8D8',
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F5132',
    marginBottom: 14,
  },

  label: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 8,
  },

  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#163B29',
    marginTop: 3,
  },

  aboutText: {
    color: '#5F7569',
    lineHeight: 22,
  },

  logoutButton: {
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 15,
    marginTop: 10,
    marginBottom: 40,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});