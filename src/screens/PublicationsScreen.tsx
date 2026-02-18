import React, { useCallback, useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { usePublicationsStore } from '../store/publicationsStore';
import SearchBar from '../components/common/SearchBar';
import ArticleCard from '../components/publications/ArticleCard';
import Avatar from '../components/common/Avatar';
import { Publication } from '../types';

/**
 * Publications screen — "Welcome back 👋"
 *
 * Features:
 * - Personalised greeting header with user avatar
 * - Search bar with 300ms debounce
 * - "Latest publications" section
 * - FlatList of article cards
 * - Loading, empty and error states
 */
const PublicationsScreen: React.FC = () => {
  const {
    publications,
    searchQuery,
    isLoading,
    error,
    setSearchQuery,
    loadPublications,
  } = usePublicationsStore();

  // Debounce timer ref
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    loadPublications();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = useCallback(
    (text: string) => {
      setSearchQuery(text);

      // Debounce API/filter call
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        loadPublications(text.trim() || undefined);
      }, 300);
    },
    [setSearchQuery, loadPublications],
  );

  const handleArticlePress = useCallback((pub: Publication) => {
    // TODO: navigate to article detail screen
    console.log('Article tapped:', pub.id);
  }, []);

  const renderHeader = () => (
    <View>
      {/* Greeting */}
      <View style={styles.greetingRow}>
        <View>
          <Text style={styles.greeting}>Welcome back 👋</Text>
          <Text style={styles.greetingSubtitle}>Start exploring publications</Text>
        </View>
        <TouchableOpacity>
          <Avatar uri="https://i.pravatar.cc/150?img=33" size={42} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchWrapper}>
        <SearchBar
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Search publications"
        />
      </View>

      {/* Section title */}
      <Text style={styles.sectionTitle}>Latest publications</Text>
    </View>
  );

  const renderEmpty = () => {
    if (isLoading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="document-text-outline" size={48} color={Colors.textMuted} />
        <Text style={styles.emptyText}>
          {searchQuery ? `No results for "${searchQuery}"` : 'No publications yet'}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {isLoading && publications.length === 0 ? (
        // Full-screen loader for first load
        <View style={styles.loadingContainer}>
          {renderHeader()}
          <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          {renderHeader()}
          <Ionicons name="alert-circle-outline" size={40} color={Colors.error} />
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => loadPublications()}
          >
            <Text style={styles.retryText}>Try again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={publications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ArticleCard publication={item} onPress={handleArticlePress} />
          )}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          // Pull-to-refresh
          refreshing={isLoading}
          onRefresh={() => loadPublications(searchQuery || undefined)}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },

  // Header
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    marginBottom: 16,
  },
  greeting: {
    fontSize: Typography.size['2xl'],
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
  },
  greetingSubtitle: {
    fontSize: Typography.size.base,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  searchWrapper: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginBottom: 16,
  },

  // States
  loadingContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  loader: {
    marginTop: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 48,
    gap: 12,
  },
  emptyText: {
    fontSize: Typography.size.base,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 12,
  },
  errorText: {
    fontSize: Typography.size.base,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  retryBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryText: {
    color: Colors.white,
    fontWeight: Typography.weight.semibold,
    fontSize: Typography.size.base,
  },
});

export default PublicationsScreen;
