import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { useAppDispatch } from '@hooks/useAppDispatch';
import { setFeedback } from '@store/slices/chatSlice';
import { FeedbackChip, FeedbackType } from '../../types/chat.types';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS } from '@theme/theme';

const CHIPS: FeedbackChip[] = ['Inaccurate', 'Too Vague', 'Too Long'];
const CHIP_ROW_HEIGHT = 42;

interface AIFeedbackRowProps {
  messageId: string;
  feedbackType: FeedbackType;
}

export default function AIFeedbackRow({ messageId, feedbackType }: AIFeedbackRowProps) {
  const dispatch = useAppDispatch();
  const [selectedChip, setSelectedChip] = useState<FeedbackChip | null>(null);

  const progress = useSharedValue(feedbackType === 'disliked' ? 1 : 0);

  // Single source of truth: progress drives everything.
  // No showChips boolean — no runOnJS callbacks — no race conditions.
  useEffect(() => {
    if (feedbackType === 'disliked') {
      progress.value = withTiming(1, { duration: 240, easing: Easing.out(Easing.cubic) });
    } else {
      progress.value = withTiming(0, { duration: 200, easing: Easing.in(Easing.cubic) });
    }
  }, [feedbackType]);

  const chipTrayStyle = useAnimatedStyle(() => ({
    height: interpolate(progress.value, [0, 1], [0, CHIP_ROW_HEIGHT]),
    opacity: progress.value,
    // pointerEvents via style not supported in RN — handled by opacity (tap-through when invisible is acceptable)
  }));

  const handleLike = useCallback(() => {
    const next: FeedbackType = feedbackType === 'liked' ? null : 'liked';
    dispatch(setFeedback({ messageId, feedbackType: next }));
    setSelectedChip(null);
  }, [dispatch, feedbackType, messageId]);

  const handleDislike = useCallback(() => {
    const next: FeedbackType = feedbackType === 'disliked' ? null : 'disliked';
    dispatch(setFeedback({ messageId, feedbackType: next }));
    setSelectedChip(null);
  }, [dispatch, feedbackType, messageId]);

  const handleChip = useCallback((chip: FeedbackChip) => {
    setSelectedChip((prev) => (prev === chip ? null : chip));
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.btn, feedbackType === 'liked' && styles.btnLiked]}
          onPress={handleLike}
          activeOpacity={0.7}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Text style={styles.btnIcon}>👍</Text>
          <Text style={[styles.btnLabel, feedbackType === 'liked' && styles.btnLabelLiked]}>
            Like
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, feedbackType === 'disliked' && styles.btnDisliked]}
          onPress={handleDislike}
          activeOpacity={0.7}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Text style={styles.btnIcon}>👎</Text>
          <Text style={[styles.btnLabel, feedbackType === 'disliked' && styles.btnLabelDisliked]}>
            Dislike
          </Text>
        </TouchableOpacity>
      </View>

      <Animated.View style={[styles.chipTray, chipTrayStyle]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}
          keyboardShouldPersistTaps="handled"
        >
          {CHIPS.map((chip) => (
            <TouchableOpacity
              key={chip}
              style={[styles.chip, selectedChip === chip && styles.chipActive]}
              onPress={() => handleChip(chip)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, selectedChip === chip && styles.chipTextActive]}>
                {chip}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.feedbackChipBg,
  },
  btnLiked: {
    backgroundColor: COLORS.feedbackChipSelected,
    borderColor: COLORS.feedbackChipBorder,
  },
  btnDisliked: {
    backgroundColor: COLORS.feedbackDislikedBg,
    borderColor: COLORS.feedbackDislikedBorder,
  },
  btnIcon: {
    fontSize: 14,
  },
  btnLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.medium,
  },
  btnLabelLiked: {
    color: COLORS.primary,
  },
  btnLabelDisliked: {
    color: COLORS.danger,
  },
  chipTray: {
    overflow: 'hidden',
  },
  chipsContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.xs,
    paddingHorizontal: 2,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.feedbackChipBg,
  },
  chipActive: {
    backgroundColor: COLORS.feedbackChipSelected,
    borderColor: COLORS.feedbackChipBorder,
  },
  chipText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.semiBold,
  },
});
