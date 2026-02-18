/**
 * Design token colors extracted from Figma design.
 * All colors are referenced by semantic name throughout the app.
 */
export const Colors = {
  // Brand / Primary (indigo-purple from Figma)
  primary: '#5B5CE0',
  primaryLight: '#EEF0FF',
  primaryMuted: '#C7C8F5',

  // Accent orange (used for morning/afternoon shifts)
  orange: '#F97316',
  orangeLight: '#FFF3ED',
  orangeMuted: '#FDD1AC',

  // Neutral text
  textPrimary: '#1C1C1E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textInverse: '#FFFFFF',

  // Backgrounds
  background: '#FFFFFF',
  backgroundSecondary: '#F9FAFB',
  backgroundOverlay: 'rgba(0, 0, 0, 0.4)',

  // Borders & dividers
  border: '#E5E7EB',
  borderLight: '#F3F4F6',

  // Status / semantic
  success: '#22C55E',
  successLight: '#DCFCE7',
  error: '#EF4444',
  errorLight: '#FEE2E2',

  // Tag colors (Publications screen)
  tagBlue: '#DBEAFE',
  tagBlueText: '#1D4ED8',
  tagPink: '#FCE7F3',
  tagPinkText: '#BE185D',
  tagGreen: '#DCFCE7',
  tagGreenText: '#15803D',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Timeline current-time indicator
  currentTime: '#5B5CE0',

  // Bottom tab bar
  tabActive: '#5B5CE0',
  tabInactive: '#9CA3AF',
} as const;
