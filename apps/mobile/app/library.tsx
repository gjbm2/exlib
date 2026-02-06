import { View, Text, StyleSheet } from 'react-native';

export default function LibraryScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>Your Library</Text>
        <Text style={styles.emptySubtitle}>
          Scan a bookshelf to start building{'\n'}your collection.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16213e',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e2e2e2',
  },
  emptySubtitle: {
    fontSize: 15,
    color: '#7a7a8a',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
});
