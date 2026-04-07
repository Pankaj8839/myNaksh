import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const COLORS = {
  // Backgrounds
  chatBackground: '#EDE8DE',
  headerBackground: '#F5F0E8',
  inputBackground: '#FFFFFF',
  overlayBackground: 'rgba(0,0,0,0.5)',

  // Bubbles
  bubbleSystem: '#FFFFFF',
  bubbleAstrologer: '#FFFFFF',
  bubbleHuman: '#FFFFFF',
  bubbleUser: '#E8F5E9',

  // Brand
  primary: '#2E7D32',
  primaryLight: '#4CAF50',
  accent: '#FF6F00',
  accentLight: '#FFF3E0',

  // Text
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textMuted: '#999999',
  textLink: '#2E7D32',
  textWarning: '#E65100',
  textOnline: '#4CAF50',
  textSystem: '#888888',

  // UI
  border: '#E0D9CC',
  divider: '#E8E0D0',
  reactionPill: '#F0EBE0',
  feedbackChipBg: '#F5F0E8',
  feedbackChipSelected: '#E8F5E9',
  feedbackChipBorder: '#C8E6C9',
  feedbackDislikedBg: '#FFEBEE',
  feedbackDislikedBorder: '#FFCDD2',
  starActive: '#FFB300',
  starInactive: '#D0C8B8',
  white: '#FFFFFF',
  black: '#000000',
  danger: '#D32F2F',
  shadow: '#000000',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
} as const;

export const FONT_WEIGHT = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
};

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 18,
  xl: 24,
  full: 999,
} as const;

export const SHADOW = {
  small: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
} as const;

export const LAYOUT = {
  screenWidth: SCREEN_WIDTH,
  bubbleMaxWidth: SCREEN_WIDTH * 0.75,
  headerHeight: 64,
  avatarSize: 42,
  inputHeight: 52,
  reactionBarHeight: 52,
} as const;

// Bubble shape: WhatsApp-style tail radius
export const BUBBLE_RADIUS = {
  // Astrologer/AI messages (left side)
  left: {
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.lg,
    borderBottomLeftRadius: RADIUS.sm,
  },
  // User messages (right side)
  right: {
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    borderBottomLeftRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.sm,
  },
} as const;
