import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useAppDispatch } from '@hooks/useAppDispatch';
import { useAppSelector } from '@hooks/useAppSelector';
import { setReplyingTo } from '@store/slices/chatSlice';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS } from '@theme/theme';

export default function ReplyPreview() {
  const dispatch = useAppDispatch();
  const replyingTo = useAppSelector((s) => s.chat.replyingTo);

  if (!replyingTo) return null;

  const senderName =
    replyingTo.sender === 'user'
      ? 'You'
      : replyingTo.sender === 'ai_astrologer'
      ? 'AI Astrologer'
      : 'Astrologer Vikram';

  return (
    <Animated.View
      entering={FadeInDown.duration(200)}
      exiting={FadeOutDown.duration(150)}
      style={styles.container}
    >
      <View style={styles.leftBorder} />
      <View style={styles.content}>
        <Text style={styles.replyingLabel}>Replying to {senderName}</Text>
        <Text style={styles.previewText} numberOfLines={1}>
          {replyingTo.text}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.closeBtn}
        onPress={() => dispatch(setReplyingTo(null))}
        activeOpacity={0.7}
      >
        <Text style={styles.closeIcon}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accentLight,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  leftBorder: {
    width: 3,
    alignSelf: 'stretch',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    marginRight: SPACING.sm,
  },
  content: {
    flex: 1,
  },
  replyingLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: 2,
  },
  previewText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textMuted,
  },
  closeBtn: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
  closeIcon: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.bold,
  },
});
