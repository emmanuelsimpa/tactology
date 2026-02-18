import React, { useRef, useEffect } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { format, addDays, startOfWeek, parseISO } from 'date-fns';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

interface WeekDatePickerProps {
  selectedDate: string; // YYYY-MM-DD
  onDateSelect: (date: string) => void;
  /** Dates that have at least one shift (show dot indicators) */
  datesWithShifts?: string[];
}

interface DayItem {
  date: Date;
  dateString: string;
  dayNumber: string;
  dayName: string;
}

/**
 * Horizontal week strip showing 7 days.
 * Active day has a filled indigo circle; days with shifts show a small dot below.
 * Scrolls to the selected date on mount / when selectedDate changes.
 */
const WeekDatePicker: React.FC<WeekDatePickerProps> = ({
  selectedDate,
  onDateSelect,
  datesWithShifts = [],
}) => {
  const listRef = useRef<FlatList<DayItem>>(null);
  const parsedSelected = parseISO(selectedDate);

  // Build 14 days centred around the selected date (one week back, one week forward)
  const weekStart = startOfWeek(parsedSelected, { weekStartsOn: 1 });
  const days: DayItem[] = Array.from({ length: 14 }, (_, i) => {
    const date = addDays(weekStart, i - 3);
    return {
      date,
      dateString: format(date, 'yyyy-MM-dd'),
      dayNumber: format(date, 'd'),
      dayName: format(date, 'EEE'),
    };
  });

  // Scroll to selected index on mount
  useEffect(() => {
    const selectedIdx = days.findIndex((d) => d.dateString === selectedDate);
    if (selectedIdx >= 0) {
      setTimeout(() => {
        listRef.current?.scrollToIndex({ index: selectedIdx, animated: true, viewPosition: 0.5 });
      }, 100);
    }
  }, [selectedDate]); // eslint-disable-line react-hooks/exhaustive-deps

  const renderDay = ({ item }: { item: DayItem }) => {
    const isSelected = item.dateString === selectedDate;
    const hasShift = datesWithShifts.includes(item.dateString);

    return (
      <TouchableOpacity
        style={styles.dayContainer}
        onPress={() => onDateSelect(item.dateString)}
        activeOpacity={0.7}
      >
        <Text style={[styles.dayName, isSelected && styles.dayNameSelected]}>
          {item.dayName}
        </Text>

        <View style={[styles.dayCircle, isSelected && styles.dayCircleSelected]}>
          <Text style={[styles.dayNumber, isSelected && styles.dayNumberSelected]}>
            {item.dayNumber}
          </Text>
        </View>

        {/* Dot indicator for days that have shifts */}
        <View style={styles.dotRow}>
          {hasShift && (
            <View style={[styles.dot, isSelected && styles.dotSelected]} />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      ref={listRef}
      data={days}
      keyExtractor={(item) => item.dateString}
      renderItem={renderDay}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      onScrollToIndexFailed={() => {}}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 16,
  },
  dayContainer: {
    alignItems: 'center',
    marginHorizontal: 6,
    minWidth: 38,
  },
  dayName: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weight.regular,
    marginBottom: 6,
  },
  dayNameSelected: {
    color: Colors.primary,
    fontWeight: Typography.weight.semibold,
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleSelected: {
    backgroundColor: Colors.primary,
  },
  dayNumber: {
    fontSize: Typography.size.base,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.medium,
  },
  dayNumberSelected: {
    color: Colors.white,
    fontWeight: Typography.weight.bold,
  },
  dotRow: {
    height: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.primary,
  },
  dotSelected: {
    backgroundColor: Colors.white,
    // When the circle bg is primary, dot should stay visible
    opacity: 0,
  },
});

export default WeekDatePicker;
