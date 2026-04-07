import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOW } from '@theme/theme';

interface StarRatingProps {
  onRate: (rating: number) => void;
}

export default function StarRating({ onRate }: StarRatingProps) {
  const [selected, setSelected] = useState(0);

  const handleRate = (rating: number) => {
    setSelected(rating);
    onRate(rating);
  };

  return (
    <View style={styles.container}>
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((star) => (
          <StarButton
            key={star}
            star={star}
            active={star <= selected}
            onPress={() => handleRate(star)}
          />
        ))}
      </View>
      <Text style={styles.hint}>Tap to rate your session</Text>
    </View>
  );
}

function StarButton({
  star,
  active,
  onPress,
}: {
  star: number;
  active: boolean;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(1.3, { damping: 8, stiffness: 300 }, () => {
      scale.value = withSpring(1, { damping: 10 });
    });
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <Animated.View style={[styles.starWrapper, animStyle]}>
        <Text style={[styles.star, active ? styles.starActive : styles.starInactive]}>
          {active ? '★' : '☆'}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: SPACING.md,
  },
  starsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  starWrapper: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  star: {
    fontSize: 36,
  },
  starActive: {
    color: COLORS.starActive,
  },
  starInactive: {
    color: COLORS.starInactive,
  },
  hint: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
