import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';

const API_URL = 'http://192.168.x.x:8000'; // Replace with your backend IP

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [scans, setScans] = useState([]);
  const [view, setView] = useState('login'); // login, upload, history

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/register?email=${email}&password=${password}`, {
        method: 'POST'
      });
      if (response.ok) {
        Alert.alert('Success', 'Account created! Please log in.');
        setEmail('');
        setPassword('');
      } else {
        Alert.alert('Error', 'Registration failed');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/token?email=${email}&password=${password}`, {
        method: 'POST'
      });
      if (response.ok) {
        const data = await response.json();
        setToken(data.access_token);
        setView('upload');
        Alert.alert('Success', 'Logged in successfully!');
      } else {
        Alert.alert('Error', 'Login failed');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken('');
    setEmail('');
    setPassword('');
    setView('login');
    setScans([]);
  };

  const loadScanHistory = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/scans`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setScans(data);
        setView('history');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Alzheimer Detection</Text>
        <Text style={styles.subtitle}>Medical Scan Analysis</Text>
      </View>

      {!token ? (
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <Button title="Login" onPress={handleLogin} color="#007AFF" />
          <Text style={styles.divider}>OR</Text>
          <Button title="Register" onPress={handleRegister} color="#34C759" />
          <Text style={styles.disclaimer}>
            For Educational Purposes Only. Not a Medical Diagnosis.
          </Text>
        </View>
      ) : (
        <>
          {view === 'upload' && (
            <View style={styles.form}>
              <Text style={styles.sectionTitle}>Upload Brain Scan</Text>
              <Button title="Select Image from Gallery" onPress={() => Alert.alert('Feature', 'Image picker would be implemented here')} color="#007AFF" />
              <Button title="Take Photo with Camera" onPress={() => Alert.alert('Feature', 'Camera would be used here')} color="#FF9500" />
              {result && (
                <View style={styles.resultBox}>
                  <Text style={styles.resultLabel}>Analysis Result:</Text>
                  <Text style={styles.resultText}>{result}</Text>
                </View>
              )}
              <Button title="View Scan History" onPress={loadScanHistory} color="#5856D6" />
              <Button title="Logout" onPress={handleLogout} color="#FF3B30" />
            </View>
          )}

          {view === 'history' && (
            <View style={styles.form}>
              <Text style={styles.sectionTitle}>Scan History</Text>
              {scans.length === 0 ? (
                <Text style={styles.emptyText}>No scans yet</Text>
              ) : (
                scans.map((scan, index) => (
                  <View key={index} style={styles.scanItem}>
                    <Text style={styles.scanFile}>{scan.filename}</Text>
                    <Text style={styles.scanResult}>Result: {scan.result}</Text>
                    <Text style={styles.scanConfidence}>Confidence: {(scan.confidence * 100).toFixed(2)}%</Text>
                    <Text style={styles.scanDate}>{new Date(scan.created_at).toLocaleDateString()}</Text>
                  </View>
                ))
              )}
              <Button title="Back to Upload" onPress={() => setView('upload')} color="#007AFF" />
              <Button title="Logout" onPress={handleLogout} color="#FF3B30" />
            </View>
          )}
        </>
      )}

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text>Processing...</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  divider: {
    textAlign: 'center',
    marginVertical: 10,
    color: '#999',
  },
  disclaimer: {
    marginTop: 15,
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  resultBox: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 5,
    marginVertical: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  resultLabel: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 14,
  },
  scanItem: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    marginBottom: 10,
    borderRadius: 5,
    borderLeftWidth: 3,
    borderLeftColor: '#34C759',
  },
  scanFile: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  scanResult: {
    marginBottom: 3,
  },
  scanConfidence: {
    marginBottom: 3,
  },
  scanDate: {
    fontSize: 12,
    color: '#999',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginVertical: 20,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});