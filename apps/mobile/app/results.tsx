import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

/**
 * Results Screen — shows books identified from a shelf scan.
 *
 * In v1, this receives results from the vision LLM shelf recognition.
 * Each book can be added to the user's library.
 */

// Placeholder data until we wire up real scan results
const PLACEHOLDER_BOOKS = [
  { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', confidence: 0.95 },
  { id: '2', title: '1984', author: 'George Orwell', confidence: 0.92 },
  { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', confidence: 0.88 },
  { id: '4', title: 'Pride and Prejudice', author: 'Jane Austen', confidence: 0.85 },
  { id: '5', title: 'The Catcher in the Rye', author: 'J.D. Salinger', confidence: 0.78 },
];

export default function ResultsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Found {PLACEHOLDER_BOOKS.length} books</Text>
        <Text style={styles.headerSubtitle}>Tap to add to your library</Text>
      </View>

      <FlatList
        data={PLACEHOLDER_BOOKS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.bookCard}>
            <View style={styles.coverPlaceholder}>
              <Text style={styles.coverText}>{item.title[0]}</Text>
            </View>
            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle}>{item.title}</Text>
              <Text style={styles.bookAuthor}>{item.author}</Text>
              <Text style={styles.confidence}>
                {Math.round(item.confidence * 100)}% match
              </Text>
            </View>
            <TouchableOpacity style={styles.addButton}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.addAllButton}
        onPress={() => router.push('/library')}
      >
        <Text style={styles.addAllButtonText}>Add All to Library</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16213e',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a3e',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#e2e2e2',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#7a7a8a',
    marginTop: 4,
  },
  list: {
    padding: 16,
    gap: 12,
  },
  bookCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a3e',
    borderRadius: 12,
    padding: 14,
    gap: 14,
  },
  coverPlaceholder: {
    width: 44,
    height: 62,
    backgroundColor: '#533483',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e2e2e2',
  },
  bookAuthor: {
    fontSize: 13,
    color: '#8a8a9a',
    marginTop: 2,
  },
  confidence: {
    fontSize: 12,
    color: '#e94560',
    marginTop: 4,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#533483',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  addAllButton: {
    backgroundColor: '#e94560',
    marginHorizontal: 16,
    marginBottom: 32,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  addAllButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
