import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { useAppDispatch } from '@hooks/useAppDispatch';
import { endSession } from '@store/slices/chatSlice';
import {
  COLORS,
  SPACING,
  FONT_SIZE,
  FONT_WEIGHT,
  LAYOUT,
  SHADOW,
  RADIUS,
} from '@theme/theme';

interface HeaderProps {
  onBack?: () => void;
}

export default function Header({ onBack }: HeaderProps) {
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      {/* Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarEmoji}>🔮</Text>
      </View>

      {/* Name + status */}
      <View style={styles.nameBlock}>
        <Text style={styles.name} numberOfLines={1}>Astrologer Vikram</Text>
        <Text style={styles.onlineStatus}>● Online</Text>
      </View>

      {/* End Chat button */}
      <TouchableOpacity
        style={styles.endChatBtn}
        onPress={() => dispatch(endSession())}
        activeOpacity={0.7}
      >
        <Text style={styles.endChatText}>End Chat</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: LAYOUT.headerHeight,
    backgroundColor: COLORS.headerBackground,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    ...SHADOW.small,
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.xs,
  },
  backArrow: {
    fontSize: FONT_SIZE.xl,
    color: COLORS.textPrimary,
    fontWeight: FONT_WEIGHT.regular,
  },
  avatar: {
    width: LAYOUT.avatarSize,
    height: LAYOUT.avatarSize,
    borderRadius: LAYOUT.avatarSize / 2,
    backgroundColor: COLORS.accentLight,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEmoji: {
    fontSize: 22,
  },
  nameBlock: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  name: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.semiBold,
    color: COLORS.textPrimary,
  },
  onlineStatus: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textOnline,
    marginTop: 1,
  },
  endChatBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    marginRight: SPACING.sm,
  },
  endChatText: {
    fontSize: 14,
    color: COLORS.danger,
    fontWeight: FONT_WEIGHT.semiBold,
  },
  privateBadge: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    backgroundColor: COLORS.white,
  },
  privateText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.bold,
    letterSpacing: 0.5,
  },
});
