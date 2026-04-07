import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useAppDispatch } from '@hooks/useAppDispatch';
import { setReaction } from '@store/slices/chatSlice';
import { COLORS, SPACING, SHADOW, RADIUS } from '@theme/theme';

const EMOJIS = ['🙏', '✨', '🌙', '🔮', '💫', '😮', '❤️'];

interface ReactionBarProps {
  messageId: string;
  anchorY: number;
  visible: boolean;
  onClose: () => void;
}

export default function ReactionBar({ messageId, anchorY, visible, onClose }: ReactionBarProps) {
  const dispatch = useAppDispatch();

  if (!visible) return null;

  const handleSelect = (emoji: string) => {
    dispatch(setReaction({ messageId, emoji }));
    onClose();
  };

  return (
    <Animated.View
      entering={FadeIn.duration(150)}
      exiting={FadeOut.duration(100)}
      style={[styles.container, { top: anchorY - 60 }]}
    >
      {EMOJIS.map((emoji) => (
        <TouchableOpacity
          key={emoji}
          style={styles.emojiBtn}
          onPress={() => handleSelect(emoji)}
          activeOpacity={0.7}
        >
          <Text style={styles.emoji}>{emoji}</Text>
        </TouchableOpacity>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: '50%',
    transform: [{ translateX: -140 }],
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    ...SHADOW.medium,
    zIndex: 100,
  },
  emojiBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 22,
  },
});
