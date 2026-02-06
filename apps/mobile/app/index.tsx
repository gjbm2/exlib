import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>ExLib</Text>
        <Text style={styles.subtitle}>Scan your shelves.{'\n'}Build your library.</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => router.push('/scan')}
        >
          <Text style={styles.scanButtonText}>Scan a Shelf</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/library')}
        >
          <Text style={styles.secondaryButtonText}>My Library</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16213e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 64,
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: '#e94560',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 18,
    color: '#a2a2b2',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 26,
  },
  actions: {
    width: '100%',
    gap: 16,
  },
  scanButton: {
    backgroundColor: '#e94560',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#533483',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#a2a2b2',
    fontSize: 16,
    fontWeight: '600',
  },
});
