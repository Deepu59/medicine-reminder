import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function AppSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    SplashScreen.hideAsync();
    const timer = setTimeout(() => setVisible(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <Text style={styles.title}>Medicine Reminder</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#5180e7',
  },
  title: { fontSize: 30, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center' },
});