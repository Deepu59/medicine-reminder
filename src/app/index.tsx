import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Medicine = {
  id: string;
  name: string;
  dose: string;
  times: string[];
};

// Sample data for now. Saved data comes in week 3.
const MEDICINES: Medicine[] = [
  { id: '1', name: 'Medicine A', dose: '1 tablet', times: ['08:00'] },
  { id: '2', name: 'Medicine B', dose: '1 tablet', times: ['08:00', '20:00'] },
  { id: '3', name: 'Medicine C', dose: '5 ml', times: ['08:00', '14:00', '20:00'] },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>My Medicines</Text>
      <FlatList
        data={MEDICINES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>{item.dose}</Text>
            <Text style={styles.detail}>{item.times.join('  •  ')}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 16, backgroundColor: '#F4F6F8' },
  title: { fontSize: 28, fontWeight: 'bold', marginVertical: 16, color: '#111827' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: '600', color: '#111827' },
  detail: { fontSize: 14, marginTop: 4, color: '#4B5563' },
});