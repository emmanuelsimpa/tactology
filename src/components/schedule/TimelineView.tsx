import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Shift } from '../../types';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import ShiftCard from './ShiftCard';

interface TimelineViewProps {
  shifts: Shift[];
  onShiftPress: (shift: Shift) => void;
}

/** Height in pixels per 30-minute slot */
const SLOT_HEIGHT = 70;
/** Width of the time label column */
const TIME_LABEL_WIDTH = 56;
/** Timeline start hour */
const START_HOUR = 7;
/** Timeline end hour */
const END_HOUR = 22;

/**
 * Timeline view for the Schedule screen.
 *
 * Architecture: each 30-minute slot is a fixed-height row.
 * Shift cards are positioned absolutely within the content area.
 * A "current time" indicator line + circle is drawn at the appropriate position.
 *
 * Decisions:
 * - Using absolute positioning (vs. FlatList) gives smooth continuous rendering
 *   with overlapping shifts handled naturally.
 * - SLOT_HEIGHT is 70px → 1 hour = 140px. Adjust if more/less density needed.
 */
const TimelineView: React.FC<TimelineViewProps> = ({ shifts, onShiftPress }) => {
  // Total number of 30-minute slots
  const totalSlots = (END_HOUR - START_HOUR) * 2;
  const totalHeight = totalSlots * SLOT_HEIGHT;

  // Current time position
  const now = new Date();
  const currentMinutes = (now.getHours() - START_HOUR) * 60 + now.getMinutes();
  const currentY = (currentMinutes / 30) * SLOT_HEIGHT;
  const showCurrentTime = currentMinutes >= 0 && currentMinutes <= totalSlots * 30;

  // Build time labels for every 30-min slot
  const timeLabels = useMemo(() => {
    const labels: { label: string; y: number }[] = [];
    for (let i = 0; i <= totalSlots; i++) {
      const totalMin = START_HOUR * 60 + i * 30;
      const h = Math.floor(totalMin / 60);
      const m = totalMin % 60;
      labels.push({
        label: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
        y: i * SLOT_HEIGHT,
      });
    }
    return labels;
  }, [totalSlots]);

  // Convert "HH:MM" to minutes-from-START_HOUR
  const timeToMinutes = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return (h - START_HOUR) * 60 + m;
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        {/* ── Time label column ─────────────────────────────────────────── */}
        <View style={[styles.labelColumn, { height: totalHeight }]}>
          {timeLabels.map((t) => (
            <View
              key={t.label}
              style={[styles.timeLabelWrapper, { top: t.y - 9 }]}
            >
              <Text style={styles.timeLabel}>{t.label}</Text>
            </View>
          ))}
        </View>

        {/* ── Content area (shift cards + grid lines) ───────────────────── */}
        <View style={[styles.contentArea, { height: totalHeight }]}>
          {/* Horizontal grid lines */}
          {timeLabels.map((t) => (
            <View
              key={`line-${t.label}`}
              style={[styles.gridLine, { top: t.y }]}
            />
          ))}

          {/* Current time indicator */}
          {showCurrentTime && (
            <View style={[styles.currentTimeLine, { top: currentY }]}>
              <View style={styles.currentTimeDot} />
              <View style={styles.currentTimeLineBar} />
            </View>
          )}

          {/* Shift cards */}
          {shifts.map((shift) => {
            const startMin = timeToMinutes(shift.startTime);
            const endMin = timeToMinutes(shift.endTime.includes(':') ? shift.endTime : `${shift.endTime}:00`);
            const topPos = (startMin / 30) * SLOT_HEIGHT + 4;
            const cardHeight = Math.max(((endMin - startMin) / 30) * SLOT_HEIGHT - 8, SLOT_HEIGHT - 8);

            return (
              <View
                key={shift.id}
                style={[styles.shiftCardWrapper, { top: topPos, height: cardHeight }]}
              >
                <ShiftCard shift={shift} onPress={onShiftPress} />
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
  container: {
    flexDirection: 'row',
  },
  labelColumn: {
    width: TIME_LABEL_WIDTH,
    position: 'relative',
  },
  timeLabelWrapper: {
    position: 'absolute',
    left: 16,
    right: 4,
  },
  timeLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weight.regular,
  },
  contentArea: {
    flex: 1,
    position: 'relative',
    marginRight: 16,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: Colors.borderLight,
  },
  shiftCardWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  // Current time indicator
  currentTimeLine: {
    position: 'absolute',
    left: -6,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  currentTimeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.currentTime,
  },
  currentTimeLineBar: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.currentTime,
    opacity: 0.6,
  },
});

export default TimelineView;
