import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { Message } from '../../types/chat.types';
import { useAppDispatch } from '@hooks/useAppDispatch';
import { setReplyingTo } from '@store/slices/chatSlice';
import MessageBubble from './MessageBubble';
import { COLORS, SPACING } from '@theme/theme';

const SWIPE_THRESHOLD = 40;
const MAX_SWIPE = 52;

interface SwipeableMessageProps {
  message: Message;
  allMessages: Message[];
  onLongPress: (messageId: string, pageY: number) => void;
  isSelected: boolean;
}

export default function SwipeableMessage({
  message,
  allMessages,
  onLongPress,
  isSelected,
}: SwipeableMessageProps) {
  const dispatch = useAppDispatch();
  const translateX = useSharedValue(0);
  const actionFired = useSharedValue(false);

  const handleSwipeReply = () => {
    dispatch(setReplyingTo(message));
  };

  const snapBack = () => {
    'worklet';
    translateX.value = withDelay(150, withTiming(0, { duration: 450 }));
  };

  const longPressGesture = Gesture.LongPress()
    .minDuration(400)
    .onStart((e) => {
      'worklet';
      runOnJS(onLongPress)(message.id, e.absoluteY);
    });

  const panGesture = Gesture.Pan()
    .activeOffsetX([10, 9999])
    .failOffsetY([-10, 10])
    .onStart(() => {
      'worklet';
      actionFired.value = false;
    })
    .onUpdate((e) => {
      'worklet';
      if (actionFired.value || e.translationX <= 0) return;
      translateX.value = Math.min(e.translationX, MAX_SWIPE);
      // Trigger + snap back the moment threshold is crossed, like WhatsApp
      if (translateX.value >= SWIPE_THRESHOLD) {
        actionFired.value = true;
        runOnJS(handleSwipeReply)();
        snapBack();
      }
    })
    .onEnd(() => {
      'worklet';
      // Snap back any leftover translation if threshold was never reached
      if (!actionFired.value) snapBack();
      actionFired.value = false;
    });

  const animatedBubbleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const replyIconStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [0, SWIPE_THRESHOLD], [0, 1]),
    transform: [
      { scale: interpolate(translateX.value, [0, SWIPE_THRESHOLD], [0.5, 1]) },
    ],
  }));

  return (
    <View style={styles.wrapper}>
      {/* Reply icon revealed by swipe */}
      <Animated.View style={[styles.replyIcon, replyIconStyle]}>
        <Text style={styles.replyIconText}>↩</Text>
      </Animated.View>

      <GestureDetector gesture={Gesture.Simultaneous(longPressGesture, panGesture)}>
        <Animated.View style={animatedBubbleStyle}>
          <MessageBubble message={message} allMessages={allMessages} />
          {isSelected && <View style={styles.selectionOverlay} pointerEvents="none" />}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  selectionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderRadius: 18,
  },
  replyIcon: {
    position: 'absolute',
    left: SPACING.md,
    top: '50%',
    zIndex: 1,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.reactionPill,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  replyIconText: {
    fontSize: 16,
    color: COLORS.primary,
  },
});
