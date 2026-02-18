import React, { useCallback, useMemo, useRef } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomSheet, {
  BottomSheetScrollView,
  BottomSheetBackdrop,
} from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import { format, parseISO } from 'date-fns';
import { Shift, ShiftColor } from '../../types';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import Avatar from '../common/Avatar';

interface ShiftDetailModalProps {
  shift: Shift | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  /** E.g. "January, 2024" */
  monthLabel?: string;
}

const TEAM_COLOR_CONFIG: Record<ShiftColor, { bg: string; text: string }> = {
  blue: { bg: Colors.primaryLight, text: Colors.primary },
  orange: { bg: Colors.orangeLight, text: Colors.orange },
  green: { bg: Colors.successLight, text: Colors.success },
  red: { bg: Colors.errorLight, text: Colors.error },
};

/**
 * Shift Details bottom sheet.
 *
 * Built with @gorhom/bottom-sheet for native feel.
 * Snap points: 85% of screen height (matches Figma full-card design).
 *
 * Sections:
 *  1. Header: back/close + title
 *  2. Time + date chips
 *  3. Description
 *  4. Service + Rooms side-by-side
 *  5. Team member shift rows
 *  6. Notes section with inline previews
 */
const ShiftDetailModal: React.FC<ShiftDetailModalProps> = ({
  shift,
  onClose,
  onPrev,
  onNext,
  monthLabel,
}) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['85%'], []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.4}
      />
    ),
    [],
  );

  const handleSheetChange = useCallback(
    (index: number) => {
      if (index === -1) onClose();
    },
    [onClose],
  );

  if (!shift) return null;

  const dateLabel = format(parseISO(shift.date), 'dd - MM - yyyy');
  const noteCount = shift.notes.length;

  const timeAgo = (isoDate: string) => {
    const diff = Date.now() - new Date(isoDate).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hr ago`;
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      onChange={handleSheetChange}
      handleIndicatorStyle={styles.handleIndicator}
      backgroundStyle={styles.sheetBackground}
    >
      <BottomSheetScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Month navigation row ──────────────────────────────────────── */}
        {monthLabel && (
          <View style={styles.monthNav}>
            <TouchableOpacity onPress={onPrev} style={styles.navBtn}>
              <Ionicons name="chevron-back" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
            <View style={styles.monthLabelRow}>
              <Ionicons name="calendar-outline" size={14} color={Colors.textSecondary} />
              <Text style={styles.monthLabel}>{monthLabel}</Text>
            </View>
            <TouchableOpacity onPress={onNext} style={styles.navBtn}>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>
        )}

        {/* ── Header row ───────────────────────────────────────────────── */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.iconBtn}>
            <Ionicons name="chevron-back" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Shift Details</Text>
          <TouchableOpacity onPress={onClose} style={styles.iconBtn}>
            <Ionicons name="close" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* ── Time + date chips ─────────────────────────────────────────── */}
        <View style={styles.chipsRow}>
          <View style={styles.chip}>
            <Ionicons name="time-outline" size={14} color={Colors.textSecondary} />
            <Text style={styles.chipText}>
              {shift.startTime} - {shift.endTime}
            </Text>
          </View>
          <View style={styles.chip}>
            <Ionicons name="calendar-outline" size={14} color={Colors.textSecondary} />
            <Text style={styles.chipText}>{dateLabel}</Text>
          </View>
        </View>

        {/* ── Description ──────────────────────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{shift.description}</Text>
        </View>

        <View style={styles.divider} />

        {/* ── Service + Rooms (side-by-side) ───────────────────────────── */}
        <View style={styles.infoGrid}>
          <View style={styles.infoCol}>
            <Text style={styles.sectionTitle}>Service</Text>
            <View style={styles.serviceTag}>
              <Text style={styles.serviceTagText}>{shift.service}</Text>
            </View>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoCol}>
            <View style={styles.roomHeader}>
              <Ionicons name="business-outline" size={13} color={Colors.textSecondary} />
              <Text style={styles.sectionTitle}> Rooms</Text>
            </View>
            <Text style={styles.roomName}>{shift.room}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* ── Team ─────────────────────────────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Team</Text>
          <View style={styles.teamList}>
            {shift.teamShifts.map((ts) => {
              const config = TEAM_COLOR_CONFIG[ts.color];
              return (
                <View
                  key={ts.id}
                  style={[styles.teamRow, { backgroundColor: config.bg }]}
                >
                  {/* Stacked avatars */}
                  <View style={styles.avatarStack}>
                    {ts.members.map((m, idx) => (
                      <View key={m.id} style={idx > 0 ? { marginLeft: -8 } : undefined}>
                        <Avatar uri={m.avatarUrl} size={32} />
                      </View>
                    ))}
                  </View>
                  <Text style={styles.teamMemberNames}>
                    {ts.members.map((m) => m.name).join(', ')}
                  </Text>
                  <Text style={[styles.teamTimeRange, { color: config.text }]}>
                    {ts.startTime} - {ts.endTime}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.divider} />

        {/* ── Notes ────────────────────────────────────────────────────── */}
        <View style={styles.section}>
          <View style={styles.notesHeader}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <TouchableOpacity style={styles.notesCountBtn}>
              <Text style={styles.notesCount}>{noteCount} notes</Text>
              <Ionicons name="arrow-forward" size={14} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {shift.notes.slice(0, 3).map((note) => (
            <View key={note.id} style={styles.noteItem}>
              <Avatar uri={note.author.avatarUrl} size={32} />
              <View style={styles.noteContent}>
                <View style={styles.noteAuthorRow}>
                  <Text style={styles.noteAuthor}>{note.author.name}</Text>
                  <Text style={styles.noteTime}>{timeAgo(note.createdAt)}</Text>
                </View>
                <Text style={styles.noteText} numberOfLines={1}>
                  {note.text}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Bottom padding */}
        <View style={{ height: 32 }} />
      </BottomSheetScrollView>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  handleIndicator: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    marginTop: 4,
  },
  sheetBackground: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },

  // Month navigation
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  navBtn: {
    padding: 4,
  },
  monthLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  monthLabel: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
  },
  iconBtn: {
    padding: 4,
  },

  // Time/Date chips
  chipsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
  },

  // Sections
  section: {
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  description: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    lineHeight: Typography.size.sm * 1.6,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: 4,
  },

  // Info grid (Service + Rooms)
  infoGrid: {
    flexDirection: 'row',
    paddingVertical: 12,
  },
  infoCol: {
    flex: 1,
  },
  infoDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 16,
  },
  roomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceTag: {
    backgroundColor: Colors.orangeLight,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.orangeMuted,
  },
  serviceTagText: {
    fontSize: Typography.size.xs,
    color: Colors.orange,
    fontWeight: Typography.weight.semibold,
  },
  roomName: {
    fontSize: Typography.size.sm,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.medium,
  },

  // Team
  teamList: {
    gap: 10,
  },
  teamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 10,
  },
  avatarStack: {
    flexDirection: 'row',
  },
  teamMemberNames: {
    flex: 1,
    fontSize: Typography.size.sm,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.medium,
  },
  teamTimeRange: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
  },

  // Notes
  notesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  notesCountBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  notesCount: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
  },
  noteItem: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  noteContent: {
    flex: 1,
  },
  noteAuthorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  noteAuthor: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
  },
  noteTime: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
  },
  noteText: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
  },
});

export default ShiftDetailModal;
