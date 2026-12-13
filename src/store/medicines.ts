import { useSyncExternalStore } from 'react';

export type Medicine = {
  id: string;
  name: string;
  dose: string;
  times: string[];
};

export type DoseStatus = 'taken' | 'skipped';

// Shared by both screens. Kept in memory only until we add storage.
let medicines: Medicine[] = [];

const listeners = new Set<() => void>();
const doseLog = new Map<string, DoseStatus>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => medicines;

export function addMedicine(name: string, dose: string, times: string[]) {
  medicines = [...medicines, { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name, dose, times }];
  listeners.forEach((listener) => listener());
}

export function deleteMedicine(id: string) {
  medicines = medicines.filter((medicine) => medicine.id !== id);
  for (const key of doseLog.keys()) {
    if (key.includes(`:${id}:`)) doseLog.delete(key);
  }
  listeners.forEach((listener) => listener());
}

function doseKey(id: string, time: string, date = new Date()) {
  const day = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  return `${day}:${id}:${time}`;
}

export function getDoseStatus(id: string, time: string) {
  return doseLog.get(doseKey(id, time));
}

export function setDoseStatus(id: string, time: string, status?: DoseStatus) {
  const key = doseKey(id, time);
  if (status) doseLog.set(key, status);
  else doseLog.delete(key);
  listeners.forEach((listener) => listener());
}

export function useMedicines() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
