import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Shift, ShiftColor } from '../../types';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import Avatar from '../common/Avatar';

interface ShiftCardProps {
  shift: Shift;
  onPress: (shift: Shift) => void;
}

/** Maps shift color variant to card background and accent colors */
const COLOR_CONFIG: Record<ShiftColor, { bg: string; border: string; timeText: string }> = {
  blue: { bg: Colors.primaryLight, border: Colors.primary, timeText: Colors.primary },
  orange: { bg: Colors.orangeLight, border: Colors.orange, timeText: Colors.orange },
  green: { bg: Colors.successLight, border: Colors.success, timeText: Colors.success },
  red: { bg: Colors.errorLight, border: Colors.error, timeText: Colors.error },
};

/**
 * Shift card used in the timeline.
 * Left-bordered card with shift name, time range, avatar + name + status.
 * Color variant (blue/orange/etc.) drives the border, bg, and time text color.
 */
const ShiftCard: React.FC<ShiftCardProps> = ({ shift, onPress }) => {
  const config = COLOR_CONFIG[shift.color];
  const timeLabel = `${shift.startTime} - ${shift.endTime}`;
  const primaryMember = shift.team[0];

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: config.bg, borderLeftColor: config.border }]}
      onPress={() => onPress(shift)}
      activeOpacity={0.8}
    >
      {/* Row 1: shift name + time range */}
      <View style={styles.topRow}>
        <Text style={styles.shiftName} numberOfLines={1}>
          {shift.name}
        </Text>
        <Text style={[styles.timeRange, { color: config.timeText }]}>{timeLabel}</Text>
      </View>

      {/* Row 2: avatar + member name + status */}
      <View style={styles.bottomRow}>
        {primaryMember && (
          <Avatar uri={primaryMember.avatarUrl} size={22} />
        )}
        <Text style={styles.memberName} numberOfLines={1}>
          {primaryMember?.name ?? ''}
        </Text>
        <Text style={styles.status}>{shift.status}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderLeftWidth: 3,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flex: 1,
    // Subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  shiftName: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  timeRange: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  memberName: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
    flex: 1,
  },
  status: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
  },
});

export default ShiftCard;
