import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BookCard({ book, testament }) {
  const isAT = testament === 'AT';
  return (
    <TouchableOpacity style={[styles.card, isAT ? styles.cardAT : styles.cardNT]}>
      <Ionicons
        name="book"
        size={22}
        color={isAT ? '#D97706' : '#2563EB'}
        style={styles.icon}
      />
      <Text style={styles.name}>{book.name}</Text>
      <Text style={styles.chapters}>{book.chapters} capítulos</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 4,
    borderRadius: 10,
    padding: 12,
    minHeight: 80,
    justifyContent: 'center',
  },
  cardAT: {
    backgroundColor: '#FEF3C7',
  },
  cardNT: {
    backgroundColor: '#DBEAFE',
  },
  icon: {
    marginBottom: 6,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  chapters: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
});
