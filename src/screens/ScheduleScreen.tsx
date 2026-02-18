import React, { useCallback, useEffect, useMemo } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { format, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale';

import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { useScheduleStore } from '../store/scheduleStore';
import WeekDatePicker from '../components/schedule/WeekDatePicker';
import RoomSelector from '../components/schedule/RoomSelector';
import TimelineView from '../components/schedule/TimelineView';
import ShiftDetailModal from '../components/modals/ShiftDetailModal';
import { Shift } from '../types';
import { SHIFTS } from '../data/mockData';

/**
 * Schedule screen — the main screen of the app.
 *
 * Layout:
 *  - Header: "My schedule" + options menu
 *  - WeekDatePicker: horizontal scrolling 7-day strip
 *  - RoomSelector: dropdown for filtering by room
 *  - TimelineView: scrollable hour-by-hour timeline with ShiftCards
 *  - ShiftDetailModal: bottom sheet that slides up when a shift is tapped
 */
const ScheduleScreen: React.FC = () => {
  const {
    shifts,
    rooms,
    selectedDate,
    selectedRoom,
    selectedShift,
    isLoadingShifts,
    error,
    setSelectedDate,
    setSelectedRoom,
    setSelectedShift,
    loadShifts,
    loadRooms,
  } = useScheduleStore();

  // Load data on mount
  useEffect(() => {
    loadRooms();
    loadShifts();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // All unique dates in mock data — used for dot indicators on date picker
  const datesWithShifts = useMemo(
    () => [...new Set(SHIFTS.map((s) => s.date))],
    [],
  );

  const handleShiftPress = useCallback(
    (shift: Shift) => setSelectedShift(shift),
    [setSelectedShift],
  );

  const handleCloseModal = useCallback(
    () => setSelectedShift(null),
    [setSelectedShift],
  );

  const monthLabel = format(parseISO(selectedDate), 'MMMM, yyyy', { locale: enUS });
  // Capitalise first letter of month
  const monthLabelCapitalised = monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1);

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My schedule</Text>
          <TouchableOpacity style={styles.menuBtn}>
            <Ionicons name="ellipsis-vertical" size={20} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* ── Week date picker ────────────────────────────────────────────── */}
        <View style={styles.datePickerSection}>
          <WeekDatePicker
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
            datesWithShifts={datesWithShifts}
          />
        </View>

        {/* ── Room selector ───────────────────────────────────────────────── */}
        <View style={styles.roomSection}>
          <RoomSelector
            rooms={rooms.length ? rooms : [{ id: 'r1', name: selectedRoom }]}
            selectedRoom={selectedRoom}
            onSelect={setSelectedRoom}
          />
        </View>

        {/* ── Timeline ─────────────────────────────────────────────────────── */}
        <View style={styles.timeline}>
          {isLoadingShifts ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.primary} />
              <Text style={styles.loadingText}>Loading shifts...</Text>
            </View>
          ) : error ? (
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle-outline" size={40} color={Colors.error} />
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={loadShifts}>
                <Text style={styles.retryText}>Try again</Text>
              </TouchableOpacity>
            </View>
          ) : shifts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="calendar-outline" size={48} color={Colors.textMuted} />
              <Text style={styles.emptyText}>No shifts on this day</Text>
            </View>
          ) : (
            <TimelineView shifts={shifts} onShiftPress={handleShiftPress} />
          )}
        </View>

        {/* ── Shift Detail Bottom Sheet ────────────────────────────────────── */}
        {selectedShift && (
          <ShiftDetailModal
            shift={selectedShift}
            onClose={handleCloseModal}
            monthLabel={monthLabelCapitalised}
          />
        )}
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  gestureRoot: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  safe: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: Typography.size['2xl'],
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Date picker strip
  datePickerSection: {
    paddingVertical: 8,
  },

  // Room selector
  roomSection: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },

  // Timeline area
  timeline: {
    flex: 1,
  },

  // Loading state
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: Typography.size.base,
    color: Colors.textSecondary,
  },

  // Error state
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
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
    marginTop: 4,
  },
  retryText: {
    color: Colors.white,
    fontSize: Typography.size.base,
    fontWeight: Typography.weight.semibold,
  },

  // Empty state
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    fontSize: Typography.size.base,
    color: Colors.textMuted,
    fontWeight: Typography.weight.medium,
  },
});

export default ScheduleScreen;
