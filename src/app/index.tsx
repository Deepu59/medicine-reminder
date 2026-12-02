
import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Medicine = {
  id: string;
  name: string;
  dose: string;
  times: string[];
};

const INITIAL_MEDICINES: Medicine[] = [
  { id: '1', name: 'Medicine A', dose: '1 tablet', times: ['08:00'] },
  { id: '2', name: 'Medicine B', dose: '1 tablet', times: ['08:00', '20:00'] },
  { id: '3', name: 'Medicine C', dose: '5 ml', times: ['08:00', '14:00', '20:00'] },
];

export default function HomeScreen() {
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);

  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [time, setTime] = useState('');

  const addMedicine = () => {
    if (!name.trim() || !dose.trim() || !time.trim()) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    // Validate 24-hour time format
    const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (!timeRegex.test(time.trim())) {
      Alert.alert('Invalid Time', 'Enter time in HH:MM format (e.g. 08:00).');
      return;
    }

    const newMedicine: Medicine = {
      id: Date.now().toString(),
      name: name.trim(),
      dose: dose.trim(),
      times: [time.trim()],
    };

    setMedicines((previous) => [...previous, newMedicine]);

    setName('');
    setDose('');
    setTime('');

    Alert.alert('Success', 'Medicine added successfully!');
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>My Medicines</Text>

      {/* Add Medicine Form */}
      <View style={styles.form}>
        <Text style={styles.formTitle}>Add Medicine</Text>

        <Text style={styles.label}>Medicine Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter medicine name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Dose</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 1 tablet, 5 ml"
          value={dose}
          onChangeText={setDose}
        />

        <Text style={styles.label}>Time (24-hour format)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 08:00"
          value={time}
          onChangeText={setTime}
          keyboardType="numbers-and-punctuation"
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={addMedicine}
        >
          <Text style={styles.addButtonText}>+ Add Medicine</Text>
        </TouchableOpacity>
      </View>

      {/* Medicine List */}
      <Text style={styles.listTitle}>Your Medicine List</Text>

      <FlatList
        data={medicines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>{item.dose}</Text>
            <Text style={styles.detail}>
              {item.times.join('  •  ')}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No medicines added yet.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#F4F6F8',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 16,
    color: '#111827',
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 14,
    color: '#111827',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
  },
  addButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#111827',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  detail: {
    fontSize: 14,
    marginTop: 4,
    color: '#4B5563',
  },
  emptyText: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 20,
  },
});
