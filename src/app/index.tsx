import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { deleteMedicine, getDoseStatus, setDoseStatus, useMedicines } from '@/store/medicines';
import { confirmAction } from '@/utils/dialogs';

export default function HomeScreen() {
  const medicines = useMedicines();
  const doses = medicines.flatMap((medicine) => medicine.times.map((time) => ({ medicine, time })))
    .sort((a, b) => a.time.localeCompare(b.time));
  const takenCount = doses.filter(({ medicine, time }) => getDoseStatus(medicine.id, time) === 'taken').length;

  function confirmDelete(id: string, name: string) {
    confirmAction('Delete medicine', `Delete ${name}?`, () => deleteMedicine(id));
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.eyebrow}>TODAY</Text>
      <Text style={styles.title}>My Medicines</Text>
      <Text style={styles.progress}>{takenCount} of {doses.length} doses taken</Text>
      <FlatList
        data={doses}
        keyExtractor={(item) => `${item.medicine.id}-${item.time}`}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.detail}>No medicines yet. Add one to build today’s schedule.</Text>}
        renderItem={({ item: { medicine, time } }) => {
          const status = getDoseStatus(medicine.id, time);
          return (
          <View style={styles.card}>
            <View style={styles.doseHeading}>
              <Text style={styles.time}>{time}</Text>
              <Text style={[styles.status, status === 'taken' && styles.taken, status === 'skipped' && styles.skipped]}>
                {status ? status.toUpperCase() : 'DUE'}
              </Text>
            </View>
            <Text style={styles.name}>{medicine.name}</Text>
            <Text style={styles.detail}>{medicine.dose}</Text>
            <View style={styles.actions}>
              <Pressable accessibilityRole="button" style={[styles.action, status === 'taken' && styles.active]} onPress={() => setDoseStatus(medicine.id, time, status === 'taken' ? undefined : 'taken')}>
                <Text style={[styles.actionText, status === 'taken' && styles.activeText]}>{status === 'taken' ? 'Taken ✓' : 'Mark taken'}</Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={[styles.action, status === 'skipped' && styles.skippedActive]} onPress={() => setDoseStatus(medicine.id, time, status === 'skipped' ? undefined : 'skipped')}>
                <Text style={styles.actionText}>{status === 'skipped' ? 'Skipped' : 'Skip'}</Text>
              </Pressable>
              <Pressable style={styles.delete} onPress={() => confirmDelete(medicine.id, medicine.name)}>
              <Text style={styles.deleteText}>Delete</Text>
            </Pressable>
          </View>
          </View>
        )}}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 16, backgroundColor: '#F4F6F8' },
  title: { fontSize: 28, fontWeight: 'bold', marginVertical: 16, color: '#111827' },
  eyebrow: { fontSize: 12, fontWeight: '700', letterSpacing: 1.2, marginTop: 14, color: '#2563EB' },
  progress: { fontSize: 15, marginTop: -10, marginBottom: 16, color: '#4B5563' },
  list: { paddingBottom: 100 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12 },
  doseHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  time: { fontSize: 16, fontWeight: '700', color: '#2563EB' },
  status: { fontSize: 11, fontWeight: '700', color: '#6B7280' },
  taken: { color: '#15803D' },
  skipped: { color: '#B45309' },
  name: { fontSize: 18, fontWeight: '600', color: '#111827' },
  detail: { fontSize: 14, marginTop: 4, color: '#4B5563' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  action: { backgroundColor: '#F3F4F6', borderRadius: 10, paddingVertical: 9, paddingHorizontal: 11 },
  active: { backgroundColor: '#DCFCE7' },
  skippedActive: { backgroundColor: '#FEF3C7' },
  actionText: { color: '#374151', fontWeight: '600', fontSize: 13 },
  activeText: { color: '#166534' },
  delete: { marginLeft: 'auto', paddingVertical: 8, paddingHorizontal: 8 },
  deleteText: { color: '#DC2626', fontWeight: '600' },
});
