import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

type BadgeColor = 'blue' | 'pink' | 'green' | 'orange';

interface BadgeProps {
  label: string;
  color?: BadgeColor;
}

const COLOR_MAP: Record<BadgeColor, { bg: string; text: string }> = {
  blue: { bg: Colors.tagBlue, text: Colors.tagBlueText },
  pink: { bg: Colors.tagPink, text: Colors.tagPinkText },
  green: { bg: Colors.tagGreen, text: Colors.tagGreenText },
  orange: { bg: Colors.orangeLight, text: Colors.orange },
};

/**
 * Tag/pill badge used on publication cards and in shift service info.
 */
const Badge: React.FC<BadgeProps> = ({ label, color = 'blue' }) => {
  const palette = COLOR_MAP[color];
  return (
    <View style={[styles.container, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.medium,
  },
});

export default Badge;
