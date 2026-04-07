import React, { useCallback, useRef } from 'react';
import { FlatList, ListRenderItem, StyleSheet } from 'react-native';
import { Message } from '../../types/chat.types';
import SwipeableMessage from './SwipeableMessage';
import { SPACING } from '@theme/theme';

interface MessageListProps {
  messages: Message[];
  onLongPress: (messageId: string, pageY: number) => void;
  selectedMessageId: string | null;
}

export default function MessageList({ messages, onLongPress, selectedMessageId }: MessageListProps) {
  const flatListRef = useRef<FlatList<Message>>(null);

  const renderItem: ListRenderItem<Message> = useCallback(({ item }) => (
    <SwipeableMessage
      message={item}
      allMessages={messages}
      onLongPress={onLongPress}
      isSelected={item.id === selectedMessageId}
    />
  ), [messages, onLongPress, selectedMessageId]);

  return (
    <FlatList
      ref={flatListRef}
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      removeClippedSubviews
      keyboardShouldPersistTaps="handled"
      onContentSizeChange={() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: SPACING.md,
    paddingBottom: SPACING.lg,
  },
});
