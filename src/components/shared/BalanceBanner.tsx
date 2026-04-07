import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from '@theme/theme';

export default function BalanceBanner() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.paidChatsIcon}>⊕</Text>
        <Text style={styles.paidChatsText}> Paid Chats Available: 0</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.lowBalanceText}>Low Balance!  </Text>
        <TouchableOpacity>
          <Text style={styles.rechargeText}>Recharge Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paidChatsIcon: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.accent,
    fontWeight: FONT_WEIGHT.semiBold,
  },
  paidChatsText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.accent,
    fontWeight: FONT_WEIGHT.medium,
  },
  lowBalanceText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textWarning,
    fontWeight: FONT_WEIGHT.semiBold,
  },
  rechargeText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.semiBold,
    textDecorationLine: 'underline',
  },
});
