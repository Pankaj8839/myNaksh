import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch } from '@hooks/useAppDispatch';
import { sendMessage } from '@store/slices/chatSlice';
import ReplyPreview from '../chat/ReplyPreview';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, LAYOUT, SHADOW } from '@theme/theme';

export default function ChatInput() {
  const dispatch = useAppDispatch();
  const [text, setText] = useState('');
  const insets = useSafeAreaInsets();

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(sendMessage(trimmed));
    setText('');
  };

  const canSend = text.trim().length > 0;

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom }]}>
      <ReplyPreview />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Type a message..."
          placeholderTextColor={COLORS.textMuted}
          multiline
          returnKeyType="default"
          blurOnSubmit={false}
        />
        <TouchableOpacity
          style={[styles.sendBtn, canSend && styles.sendBtnActive]}
          onPress={handleSend}
          activeOpacity={0.8}
          disabled={!canSend}
        >
          <Text style={styles.sendIcon}>➤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.inputBackground,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOW.small,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minHeight: LAYOUT.inputHeight,
  },
  input: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.chatBackground,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING.md,
    paddingTop: Platform.OS === 'ios' ? 10 : SPACING.sm,
    paddingBottom: Platform.OS === 'ios' ? 10 : SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.sm,
    maxHeight: 100,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnActive: {
    backgroundColor: COLORS.primary,
    ...SHADOW.small,
  },
  sendIcon: {
    fontSize: 16,
    color: COLORS.white,
    marginLeft: 2,
  },
});
