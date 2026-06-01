import { useState } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  StyleSheet, SafeAreaView, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BookCard from '../components/BookCard';
import { antigoTestamento, novoTestamento } from '../data/bible';

const FILTERS = ['Todos', 'Antigo Testamento', 'Novo Testamento'];

export default function BibleScreen() {
  const [search, setSearch]   = useState('');
  const [filter, setFilter]   = useState('Todos');

  const filterBooks = (books) =>
    books.filter((b) =>
      b.name.toLowerCase().includes(search.toLowerCase())
    );

  const showAT = filter === 'Todos' || filter === 'Antigo Testamento';
  const showNT = filter === 'Todos' || filter === 'Novo Testamento';

  const atBooks = filterBooks(antigoTestamento);
  const ntBooks = filterBooks(novoTestamento);

  const renderGrid = (books, testament) => {
    const rows = [];
    for (let i = 0; i < books.length; i += 2) {
      rows.push(
        <View key={i} style={styles.row}>
          <BookCard book={books[i]} testament={testament} />
          {books[i + 1] ? (
            <BookCard book={books[i + 1]} testament={testament} />
          ) : (
            <View style={{ flex: 1, margin: 4 }} />
          )}
        </View>
      );
    }
    return rows;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.title}>Bíblia Sagrada</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar livro..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Filtros */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {showAT && atBooks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Antigo Testamento</Text>
            {renderGrid(atBooks, 'AT')}
          </View>
        )}

        {showNT && ntBooks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Novo Testamento</Text>
            {renderGrid(ntBooks, 'NT')}
          </View>
        )}

        {atBooks.length === 0 && ntBooks.length === 0 && (
          <Text style={styles.noResults}>Nenhum livro encontrado.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
    height: 42,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1F2937',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filterBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingVertical: 7,
    alignItems: 'center',
  },
  filterBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 12,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    marginLeft: 4,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
  },
  noResults: {
    textAlign: 'center',
    color: '#9CA3AF',
    marginTop: 40,
    fontSize: 14,
  },
});
