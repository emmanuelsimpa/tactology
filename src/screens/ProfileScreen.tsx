import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import Avatar from '../components/common/Avatar';

/**
 * Profile screen — displays user info and settings shortcuts.
 */
const ProfileScreen: React.FC = () => {
  const menuItems = [
    { icon: 'person-outline', label: 'Personal information' },
    { icon: 'notifications-outline', label: 'Notifications' },
    { icon: 'lock-closed-outline', label: 'Security' },
    { icon: 'language-outline', label: 'Language & region' },
    { icon: 'help-circle-outline', label: 'Help & support' },
  ] as const;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>

        {/* User card */}
        <View style={styles.userCard}>
          <Avatar uri="https://i.pravatar.cc/150?img=33" size={64} />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Elijah Oyindamola</Text>
            <Text style={styles.userRole}>Nurse • Room1</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Ionicons name="pencil-outline" size={18} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Menu items */}
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.label} style={styles.menuItem}>
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon as any} size={20} color={Colors.primary} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign out */}
        <TouchableOpacity style={styles.signOutBtn}>
          <Ionicons name="log-out-outline" size={18} color={Colors.error} />
          <Text style={styles.signOutText}>Sign out</Text>
        </TouchableOpacity>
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
    marginBottom: 24,
  },

  // User card
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 20,
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    marginBottom: 24,
  },
  userInfo: { flex: 1 },
  userName: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  userRole: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
  },
  editBtn: {
    padding: 8,
    backgroundColor: Colors.white,
    borderRadius: 8,
  },

  // Menu
  menu: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    backgroundColor: Colors.white,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: Typography.size.base,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.regular,
  },

  // Sign out
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    justifyContent: 'center',
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: Colors.errorLight,
    borderRadius: 14,
    backgroundColor: Colors.errorLight,
  },
  signOutText: {
    fontSize: Typography.size.base,
    color: Colors.error,
    fontWeight: Typography.weight.semibold,
  },
});

export default ProfileScreen;
