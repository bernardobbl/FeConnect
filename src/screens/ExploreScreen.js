import { useState } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  StyleSheet, SafeAreaView, Image, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { trendingTopics, suggestions } from '../data/topics';

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [follows, setFollows] = useState(
    suggestions.reduce((acc, s) => ({ ...acc, [s.id]: s.following }), {})
  );

  const toggleFollow = (id) => {
    setFollows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar orações, versículos..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Tópicos em Alta */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="trending-up" size={18} color="#2563EB" />
            <Text style={styles.sectionTitle}>Tópicos em Alta</Text>
          </View>

          {trendingTopics.map((topic, index) => (
            <TouchableOpacity key={topic.id} style={styles.topicRow}>
              <View style={styles.topicInfo}>
                <Text style={styles.topicTag}>{topic.tag}</Text>
                <Text style={styles.topicCount}>{topic.count}</Text>
              </View>
              <Ionicons name="trending-up-outline" size={16} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sugestões para Seguir */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Sugestões para Seguir</Text>

          {suggestions.map((person) => (
            <View key={person.id} style={styles.suggestionRow}>
              <Image source={{ uri: person.avatar }} style={styles.avatar} />
              <View style={styles.personInfo}>
                <Text style={styles.personName}>{person.name}</Text>
                <Text style={styles.personUsername}>{person.username}</Text>
              </View>
              <TouchableOpacity
                style={[
                  styles.followBtn,
                  follows[person.id] && styles.followingBtn,
                ]}
                onPress={() => toggleFollow(person.id)}
              >
                <Text style={[
                  styles.followBtnText,
                  follows[person.id] && styles.followingBtnText,
                ]}>
                  {follows[person.id] ? 'Seguindo' : 'Seguir'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 8,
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
  section: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  topicInfo: {
    flex: 1,
  },
  topicTag: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2563EB',
  },
  topicCount: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E5E7EB',
    marginRight: 10,
  },
  personInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  personUsername: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 1,
  },
  followBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 7,
  },
  followingBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#2563EB',
  },
  followBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  followingBtnText: {
    color: '#2563EB',
  },
});
