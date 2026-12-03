import { useSyncExternalStore } from 'react';

export type Medicine = {
  id: string;
  name: string;
  dose: string;
  times: string[];
};

// Shared by both screens. Kept in memory only until we add storage.
let medicines: Medicine[] = [
  { id: '1', name: 'Medicine A', dose: '1 tablet', times: ['08:00'] },
  { id: '2', name: 'Medicine B', dose: '1 tablet', times: ['08:00', '20:00'] },
  { id: '3', name: 'Medicine C', dose: '5 ml', times: ['08:00', '14:00', '20:00'] },
];

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => medicines;

export function addMedicine(name: string, dose: string, time: string) {
  medicines = [...medicines, { id: Date.now().toString(), name, dose, times: [time] }];
  listeners.forEach((listener) => listener());
}

export function deleteMedicine(id: string) {
  medicines = medicines.filter((medicine) => medicine.id !== id);
  listeners.forEach((listener) => listener());
}

export function useMedicines() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}