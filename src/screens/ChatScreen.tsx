import React, { useState } from 'react';
import { StyleSheet, View, TouchableWithoutFeedback, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch } from '@hooks/useAppDispatch';
import { useAppSelector } from '@hooks/useAppSelector';
import Header from '@components/shared/Header';
import BalanceBanner from '@components/shared/BalanceBanner';
import ChatInput from '@components/shared/ChatInput';
import MessageList from '@components/chat/MessageList';
import ReactionBar from '@components/chat/ReactionBar';
import EndChatOverlay from '@components/rating/EndChatOverlay';
import { endSession } from '@store/slices/chatSlice';
import { COLORS, LAYOUT } from '@theme/theme';

export default function ChatScreen() {
  const { messages, isSessionEnded } = useAppSelector((s) => s.chat);
  const [reactionTarget, setReactionTarget] = useState<{ id: string; y: number } | null>(null);
  const insets = useSafeAreaInsets();

  const handleLongPress = (id: string, y: number) => {
    setReactionTarget({ id, y });
  };

  const dismissReaction = () => setReactionTarget(null);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={insets.top + LAYOUT.headerHeight}
      >
        <TouchableWithoutFeedback onPress={dismissReaction}>
          <View style={styles.chatArea}>
            <MessageList
              messages={messages}
              onLongPress={handleLongPress}
              selectedMessageId={reactionTarget?.id ?? null}
            />
          </View>
        </TouchableWithoutFeedback>

        <ChatInput />
      </KeyboardAvoidingView>


      {reactionTarget && (
        <ReactionBar
          messageId={reactionTarget.id}
          anchorY={reactionTarget.y}
          visible
          onClose={dismissReaction}
        />
      )}

      <EndChatOverlay
        visible={isSessionEnded}
        onClose={() => { }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.chatBackground,
  },
  keyboardView: {
    flex: 1,
  },
  chatArea: {
    flex: 1,
    backgroundColor: COLORS.chatBackground,
  },
});
