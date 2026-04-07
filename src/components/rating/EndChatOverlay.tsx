import React from 'react';
import { View, Text, Alert, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useAppDispatch } from '@hooks/useAppDispatch';
import { submitRating } from '@store/slices/chatSlice';
import StarRating from './StarRating';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOW } from '@theme/theme';

interface EndChatOverlayProps {
  visible: boolean;
  onClose: () => void;
}

export default function EndChatOverlay({ visible, onClose }: EndChatOverlayProps) {
  const dispatch = useAppDispatch();

  const handleRate = (rating: number) => {
    dispatch(submitRating(rating));
    setTimeout(() => {
      Alert.alert(
        'Thank you! 🙏',
        `You rated this session ${rating} star${rating !== 1 ? 's' : ''}. Your feedback helps us improve.`,
        [{ text: 'Done', onPress: onClose }]
      );
    }, 300);
  };

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent>
      <View style={styles.backdrop}>
        <Animated.View
          entering={FadeInUp.duration(300).springify()}
          style={styles.card}
        >
          <Text style={styles.moonEmoji}>🌙</Text>
          <Text style={styles.title}>Thank you for your session</Text>
          <Text style={styles.subtitle}>
            We hope the consultation was insightful.
          </Text>

          <View style={styles.divider} />

          <StarRating onRate={handleRate} />

          <TouchableOpacity style={styles.skipBtn} onPress={onClose} activeOpacity={0.7}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.overlayBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xxl,
    marginHorizontal: SPACING.xl,
    alignItems: 'center',
    width: '88%',
    ...SHADOW.medium,
    gap: SPACING.md,
  },
  moonEmoji: {
    fontSize: 36,
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.semiBold,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: SPACING.sm,
  },
  skipBtn: {
    marginTop: SPACING.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.xl,
  },
  skipText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textMuted,
  },
});
