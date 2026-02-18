import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';

/**
 * Home screen — quick-access dashboard.
 * Provides shortcuts to Schedule and Publications.
 */
const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>Home</Text>
        <Text style={styles.subtitle}>Choose a section to get started</Text>

        <View style={styles.cards}>
          <TouchableOpacity
            style={[styles.card, { backgroundColor: Colors.primaryLight }]}
            onPress={() => router.push('/(tabs)/schedule')}
          >
            <View style={[styles.iconCircle, { backgroundColor: Colors.primary }]}>
              <Ionicons name="calendar" size={26} color={Colors.white} />
            </View>
            <Text style={styles.cardTitle}>My Schedule</Text>
            <Text style={styles.cardSubtitle}>View your shifts for today</Text>
            <Ionicons
              name="arrow-forward"
              size={16}
              color={Colors.primary}
              style={styles.cardArrow}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: Colors.orangeLight }]}
            onPress={() => router.push('/(tabs)/publications')}
          >
            <View style={[styles.iconCircle, { backgroundColor: Colors.orange }]}>
              <Ionicons name="document-text" size={26} color={Colors.white} />
            </View>
            <Text style={styles.cardTitle}>Publications</Text>
            <Text style={styles.cardSubtitle}>Latest medical articles</Text>
            <Ionicons
              name="arrow-forward"
              size={16}
              color={Colors.orange}
              style={styles.cardArrow}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 24 },
  title: {
    fontSize: Typography.size['2xl'],
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: Typography.size.base,
    color: Colors.textSecondary,
    marginBottom: 32,
  },
  cards: { gap: 16 },
  card: {
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  cardArrow: { alignSelf: 'flex-end' },
});

export default HomeScreen;
