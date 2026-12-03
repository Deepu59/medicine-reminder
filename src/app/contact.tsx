import { useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Contact = { name: string; phone: string };

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [contact, setContact] = useState<Contact | null>(null);

  function handleSave() {
    const number = phone.replace(/[\s-]/g, '');

    if (!name.trim()) {
      Alert.alert('Missing name', 'Enter the contact name.');
      return;
    }
    if (!/^\+?\d{7,15}$/.test(number)) {
      Alert.alert('Invalid number', 'Enter 7 to 15 digits. A + at the start is allowed.');
      return;
    }

    setContact({ name: name.trim(), phone: number });
    setName('');
    setPhone('');
  }

  function confirmDelete() {
    Alert.alert('Delete contact', 'Delete this contact?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => setContact(null) },
    ]);
  }

  async function openLink(url: string) {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Not available', 'Calls and messages need a real phone.');
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <Text style={styles.title}>Family Contact</Text>

        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter name"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholder="e.g. +977 98XXXXXXXX"
          placeholderTextColor="#9CA3AF"
          keyboardType="phone-pad"
        />

        <Pressable style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Save Contact</Text>
        </Pressable>

        {contact && (
          <View style={styles.card}>
            <Text style={styles.name}>{contact.name}</Text>
            <Text style={styles.detail}>{contact.phone}</Text>

            <View style={styles.row}>
              <Pressable
                style={[styles.button, styles.half]}
                onPress={() => openLink(`tel:${contact.phone}`)}>
                <Text style={styles.buttonText}>Call</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.half]}
                onPress={() => openLink(`sms:${contact.phone}`)}>
                <Text style={styles.buttonText}>Message</Text>
              </Pressable>
            </View>

            <Pressable style={styles.delete} onPress={confirmDelete}>
              <Text style={styles.deleteText}>Delete Contact</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F4F6F8' },
  content: { padding: 16, paddingBottom: 100 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#111827' },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, color: '#374151' },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    color: '#111827',
  },
  button: { backgroundColor: '#2563EB', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginTop: 20 },
  name: { fontSize: 18, fontWeight: '600', color: '#111827' },
  detail: { fontSize: 14, marginTop: 4, marginBottom: 12, color: '#4B5563' },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  delete: { alignItems: 'center', paddingVertical: 12, marginTop: 8 },
  deleteText: { color: '#DC2626', fontWeight: '600' },
});