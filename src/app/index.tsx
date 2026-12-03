import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { deleteMedicine, useMedicines } from '@/store/medicines';

export default function HomeScreen() {
  const medicines = useMedicines();

  function confirmDelete(id: string, name: string) {
    Alert.alert('Delete medicine', `Delete ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteMedicine(id) },
    ]);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>My Medicines</Text>
      <FlatList
        data={medicines}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.detail}>No medicines yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>{item.dose}</Text>
            <Text style={styles.detail}>{item.times.join('  •  ')}</Text>
            <Pressable style={styles.delete} onPress={() => confirmDelete(item.id, item.name)}>
              <Text style={styles.deleteText}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 16, backgroundColor: '#F4F6F8' },
  title: { fontSize: 28, fontWeight: 'bold', marginVertical: 16, color: '#111827' },
  list: { paddingBottom: 100 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: '600', color: '#111827' },
  detail: { fontSize: 14, marginTop: 4, color: '#4B5563' },
  delete: { alignSelf: 'flex-end', paddingVertical: 8, paddingHorizontal: 12 },
  deleteText: { color: '#DC2626', fontWeight: '600' },
});