import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      if (!email.trim() || !password.trim()) {
        Alert.alert(
          'Validation Error',
          'Please enter both email and password.'
        );
        return;
      }

      const storedUser = await AsyncStorage.getItem('registeredUser');

      if (!storedUser) {
        Alert.alert(
          'No Account Found',
          'Please register an account first.'
        );
        return;
      }

      const user = JSON.parse(storedUser);

      if (
        email.toLowerCase() === user.email.toLowerCase() &&
        password === user.password
      ) {
        await AsyncStorage.setItem(
          'loggedInUser',
          JSON.stringify(user)
        );

        navigation.replace('Dashboard');
      } else {
        Alert.alert(
          'Login Failed',
          'Incorrect email or password.'
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Something went wrong. Please try again.'
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.card}>

        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>SP</Text>
        </View>

        <Text style={styles.title}>
          Smart Student Planner
        </Text>

        <Text style={styles.subtitle}>
          Organise your modules, assignments and deadlines efficiently.
        </Text>

        <Text style={styles.label}>
          Email Address
        </Text>

        <TextInput
          style={styles.input}
          placeholder="student@email.com"
          placeholderTextColor="#8FA99B"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>
          Password
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Password"
          placeholderTextColor="#8FA99B"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>
            Login
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.registerLink}>
            Don't have an account? Register
          </Text>
        </TouchableOpacity>

      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F5132',
    justifyContent: 'center',
    padding: 22,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },

  logoCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#DDF7E8',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  logoText: {
    color: '#0F5132',
    fontSize: 26,
    fontWeight: 'bold',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F5132',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#5F7569',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 26,
    lineHeight: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#254D38',
    marginBottom: 6,
  },

  input: {
    backgroundColor: '#F4FBF7',
    borderWidth: 1,
    borderColor: '#CFE8D8',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    fontSize: 15,
    color: '#163B29',
  },

  button: {
    backgroundColor: '#0F5132',
    paddingVertical: 15,
    borderRadius: 14,
    marginTop: 6,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },

  registerLink: {
    textAlign: 'center',
    color: '#0F5132',
    fontWeight: '600',
    marginTop: 18,
  },
});